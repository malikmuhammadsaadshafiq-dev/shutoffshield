import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  input: z.string().regex(/^\d{5}$/, "Invalid zip code format"),
  options: z.object({
    householdSize: z.number().int().min(1).max(15),
    annualIncome: z.number().min(0),
  }),
});

// TODO: replace with DB
const PROGRAMS = [
  { id: "liheap-federal", name: "LIHEAP Emergency Assistance", zips: ["10001", "10002", "90210", "60601"], maxIncome: { 1: 20000, 2: 27000, 3: 34000, 4: 41000 }, funding: 85 },
  { id: "warm-home", name: "Warm Home Utility Relief", zips: ["90210", "90211", "90212"], maxIncome: { 1: 25000, 2: 34000, 3: 42000 }, funding: 42 },
  { id: "neighbors-help", name: "Neighbors Emergency Fund", zips: ["60601", "60602"], maxIncome: { 1: 30000, 2: 40000, 3: 50000 }, funding: 12 },
];

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const { input: zip, options } = parsed.data;
  const { householdSize, annualIncome } = options;

  const matches = PROGRAMS.filter(p => {
    if (!p.zips.includes(zip)) return false;
    const limit = p.maxIncome[Math.min(householdSize, 4)] || Object.values(p.maxIncome).pop() || 0;
    return annualIncome <= limit;
  }).map(p => {
    const limit = p.maxIncome[Math.min(householdSize, 4)] || Object.values(p.maxIncome).pop() || 1;
    const ratio = annualIncome / (limit as number);
    return { ...p, eligibilityScore: Math.max(0, Math.round((1 - ratio) * 100)), priority: ratio < 0.5 ? "high" : "medium" };
  });

  const metadata = {
    zipCode: zip,
    householdSize,
    povertyLevelPercent: Math.round((annualIncome / (15060 * householdSize)) * 100),
    matchesFound: matches.length,
    totalChecked: PROGRAMS.length,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json({ result: { programs: matches }, metadata });
}