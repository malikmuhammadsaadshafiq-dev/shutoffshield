import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  input: z.string().min(1, "Program selection required"),
  options: z.record(z.any()).optional()
});

// TODO: replace with DB
const PROGRAMS = [
  { id: "liheap", name: "LIHEAP Federal", requirements: ["gov_id", "ssn_card", "paystub_30d", "utility_bill", "lease_agreement"], fundingStatus: "open" },
  { id: "catholic_charities", name: "Catholic Charities Emergency", requirements: ["gov_id", "proof_income_90d", "shutoff_notice", "bank_statement"], fundingStatus: "limited" },
  { id: "salvation_army", name: "Salvation Army HeatShare", requirements: ["gov_id", "ssn_card", "paystub_60d", "utility_bill"], fundingStatus: "open" },
  { id: "dhs_local", name: "County DHS Crisis", requirements: ["gov_id", "proof_income_30d", "lease_agreement", "birth_certificate"], fundingStatus: "closed" }
];

const DOC_CATEGORIES: Record<string, string> = {
  gov_id: "Identity Verification", ssn_card: "Identity Verification",
  paystub_30d: "Income Documentation", paystub_60d: "Income Documentation",
  proof_income_30d: "Income Documentation", proof_income_90d: "Income Documentation",
  utility_bill: "Residence Proof", lease_agreement: "Residence Proof",
  shutoff_notice: "Crisis Documentation", bank_statement: "Financial Verification",
  birth_certificate: "Household Composition"
};

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const programIds = parsed.data.input.split(',').map((s: string) => s.trim()).filter(Boolean);
  if (programIds.length === 0) {
    return NextResponse.json({ error: "No valid program IDs provided", code: "EMPTY_SELECTION" }, { status: 400 });
  }

  const selectedPrograms = PROGRAMS.filter(p => programIds.includes(p.id));
  if (selectedPrograms.length === 0) {
    return NextResponse.json({ error: "No matching programs found", code: "PROGRAMS_NOT_FOUND" }, { status: 404 });
  }

  const allDocs = new Set<string>();
  selectedPrograms.forEach(p => p.requirements.forEach(r => allDocs.add(r)));
  
  const checklist = Array.from(allDocs).map(docId => ({
    id: docId,
    displayName: docId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    category: DOC_CATEGORIES[docId] || "Other",
    requiredBy: selectedPrograms.filter(p => p.requirements.includes(docId)).map(p => p.name),
    priority: docId.includes('shutoff') ? 'urgent' : 'standard'
  }));

  const categories = [...new Set(checklist.map(c => c.category))];
  const urgentCount = checklist.filter(c => c.priority === 'urgent').length;

  return NextResponse.json({
    result: {
      programsAnalyzed: selectedPrograms.length,
      totalDocumentsRequired: checklist.length,
      uniqueCategories: categories.length,
      checklist: checklist.sort((a, b) => a.category.localeCompare(b.category) || a.displayName.localeCompare(b.displayName)),
      estimatedCompletionMinutes: checklist.length * 8 + (urgentCount * 15)
    },
    metadata: {
      generatedAt: new Date().toISOString(),
      urgentItemsCount: urgentCount,
      programDetails: selectedPrograms.map(p => ({ id: p.id, name: p.name, status: p.fundingStatus }))
    }
  });
}