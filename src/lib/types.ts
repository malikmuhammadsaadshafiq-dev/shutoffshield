export interface Item {
  id: string;
  data: any;
  createdAt: Date;
}

export interface EmergencyProgram {
  id: string;
  name: string;
  provider: string;
  zipCodes: string[];
  minIncome?: number;
  maxIncome: number;
  householdSizeRules: Record<number, number>;
  requiredDocuments: DocumentType[];
  fundingStatus: FundingStatus;
  applicationMethod: 'api' | 'mail' | 'portal';
  apiEndpoint?: string;
  deadline?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type DocumentType = 
  | 'pay_stub'
  | 'id_card'
  | 'lease_agreement'
  | 'utility_bill'
  | 'tax_return'
  | 'bank_statement'
  | 'proof_of_residence'
  | 'social_security_card'
  | 'unemployment_proof';

export interface FundingStatus {
  programId: string;
  currentBudget: number;
  totalAllocated: number;
  lastUpdated: Date;
  status: 'open' | 'low_funds' | 'closed' | 'waitlist';
  nextRefresh: Date;
  applicationsPending: number;
}

export interface Household {
  id: string;
  zipCode: string;
  income: number;
  householdSize: number;
  members: HouseholdMember[];
  documents: Record<DocumentType, string[]>;
  createdAt: Date;
  updatedAt: Date;
}

export interface HouseholdMember {
  id: string;
  name: string;
  age: number;
  relationship: 'self' | 'spouse' | 'child' | 'parent' | 'other';
  disabled: boolean;
  veteran: boolean;
  student: boolean;
}

export interface ApplicationSubmission {
  id: string;
  householdId: string;
  programIds: string[];
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'partial';
  submissions: SingleSubmission[];
  consolidatedPacketUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SingleSubmission {
  programId: string;
  status: 'pending' | 'submitting' | 'submitted' | 'confirmed' | 'rejected' | 'error';
  payload?: Record<string, unknown>;
  errorMessage?: string;
  confirmationNumber?: string;
  submittedAt?: Date;
}

export interface DocumentChecklist {
  householdId: string;
  programIds: string[];
  required: DocumentRequirement[];
  missing: DocumentRequirement[];
  optional: DocumentRequirement[];
  generatedAt: Date;
  expiresAt: Date;
}

export interface DocumentRequirement {
  type: DocumentType;
  description: string;
  count: number;
  programs: string[];
  critical: boolean;
  validityDays?: number;
}

export interface EligibilityResult {
  programId: string;
  eligible: boolean;
  reasons: string[];
  confidenceScore: number;
  estimatedBenefit?: number;
  priorityRank: number;
}

export interface PreFillPayload {
  householdId: string;
  programId: string;
  formData: Record<string, string | number | boolean | Date>;
  pdfUrl?: string;
  apiPayload?: Record<string, unknown>;
  generatedAt: Date;
  checksum: string;
}

export interface ShutoffShieldError {
  error: string;
  code: string;
}

export interface ZipCodeData {
  zip: string;
  city: string;
  state: string;
  ami: number;
  programs: string[];
  utilityProviders: string[];
}

export type IncomeBracket = 'extremely_low' | 'very_low' | 'low' | 'moderate' | 'above_moderate';

export interface ProgramMatcherInput {
  zipCode: string;
  income: number;
  householdSize: number;
  hasDisability: boolean;
  hasSenior: boolean;
  hasChild: boolean;
}

export interface FundingUpdate {
  programId: string;
  newBudget: number;
  timestamp: Date;
  source: 'liheap_scrape' | 'charity_api' | 'manual_update';
}