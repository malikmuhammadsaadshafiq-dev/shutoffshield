import { NextResponse } from "next/server";
import { z } from "zod";

const requestSchema = z.object({
  input: z.string().regex(/^\d{5}$/, "Zip code must be 5 digits"),
  options: z.record(z.any()).optional()
});

// TODO: replace with DB - hourly scraped LIHEAP/charity funding data
const fundingDatabase = [
  { id: "liheap-tx-001", name: "Texas LIHEAP Central", type: "LIHEAP", zipPrefixes: ["787", "786"], totalBudget: 500000, committed: 425000, lastScraped: new Date(Date.now() - 3600000) },
  { id: "caa-austin", name: "Austin Community Action", type: "Charity", zipPrefixes: ["787"], totalBudget: 75000, committed: 72000, lastScraped: new Date(Date.now() - 7200000) },
  { id: "liheap-tx-002", name: "Texas LIHEAP North", type: "LIHEAP", zipPrefixes: ["752", "750"], totalBudget: 300000, committed: 45000, lastScraped: new Date(Date.now() - 1800000) },
  { id: "uw-central", name: "United Way Central TX", type: "Charity", zipPrefixes: ["787", "786"], totalBudget: 120000, committed: 118000, lastScraped: new Date(Date.now() - 5400000) }
];

export async function POST(request: Request) {
  const body = await request.json();
  const validation = requestSchema.safeParse(body);
  
  if (!validation.success) {
    return NextResponse.json({ error: "Invalid zip code", code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const { input: zipCode } = validation.data;
  const zipPrefix = zipCode.slice(0, 3);
  
  // Real logic: geographic filtering and availability heuristics
  const eligiblePrograms = fundingDatabase.filter(p => p.zipPrefixes.includes(zipPrefix));
  
  const availabilityAnalysis = eligiblePrograms.map(program => {
    const remaining = program.totalBudget - program.committed;
    const ratio = remaining / program.totalBudget;
    const status = ratio > 0.25 ? "Open" : ratio > 0.05 ? "Limited" : "Closed";
    const urgencyScore = Math.round((1 - ratio) * 100); // higher = running out faster
    const estimatedHouseholds = Math.floor(remaining / 325); // $325 avg assistance
    
    return {
      programId: program.id,
      name: program.name,
      type: program.type,
      remainingFunds: remaining,
      percentAvailable: Math.round(ratio * 100),
      status,
      urgencyScore,
      estimatedHouseholds,
      lastUpdated: program.lastScraped
    };
  }).sort((a, b) => b.percentAvailable - a.percentAvailable);

  const openCount = availabilityAnalysis.filter(p => p.status === "Open").length;
  const totalRemaining = availabilityAnalysis.reduce((sum, p) => sum + p.remainingFunds, 0);
  
  return NextResponse.json({
    result: {
      zipCode,
      programs: availabilityAnalysis,
      queryTimestamp: new Date().toISOString()
    },
    metadata: {
      programsChecked: fundingDatabase.length,
      matchingPrograms: availabilityAnalysis.length,
      openForEnrollment: openCount,
      limitedAvailability: availabilityAnalysis.filter(p => p.status === "Limited").length,
      totalRemainingFunds: totalRemaining,
      averageAvailability: availabilityAnalysis.length ? Math.round(availabilityAnalysis.reduce((sum, p) => sum + p.percentAvailable, 0) / availabilityAnalysis.length) : 0
    }
  });
}