export type DocumentType =
  | 'AADHAAR_CARD'
  | 'PAN_CARD'
  | 'MARKSHEET_10TH'
  | 'MARKSHEET_12TH'
  | 'INCOME_CERTIFICATE'
  | 'DOMICILE_CERTIFICATE'
  | 'CASTE_CERTIFICATE'
  | 'BANK_PASSBOOK'
  | 'DRIVING_LICENCE'
  | 'RESUME';

export interface DocumentGuide {
  documentType: DocumentType;
  documentName: string;
  purpose: string;
  requiredDocuments: string[];
  officialWebsite: string;
  applicationProcess: string[];
  estimatedProcessingTime: string;
  fees: string;
  importantNotes: string[];
}

export interface UserDocument {
  id: number;
  documentType: DocumentType;
  documentName: string;
  fileUrl: string;
  extractedText?: string;
  verified: boolean;
  uploadedAt: string;
}

export interface DashboardSummary {
  totalDocuments: number;
  verifiedDocuments: number;
  missingDocuments: DocumentType[];
  readinessScore: number;
}

export interface GoalAdvisorResponse {
  goal: string;
  requiredDocuments: DocumentType[];
  availableDocuments: DocumentType[];
  missingDocuments: DocumentType[];
  actionPlan: string[];
}

export interface SchemeEligibilityResponse {
  name: string;
  description: string;
  eligibility: string;
  requiredDocuments: string[];
  missingDocuments: string[];
  applyLink: string;
}

export const documentLabels: Record<DocumentType, string> = {
  AADHAAR_CARD: 'Aadhaar Card',
  PAN_CARD: 'PAN Card',
  MARKSHEET_10TH: '10th Marksheet',
  MARKSHEET_12TH: '12th Marksheet',
  INCOME_CERTIFICATE: 'Income Certificate',
  DOMICILE_CERTIFICATE: 'Domicile Certificate',
  CASTE_CERTIFICATE: 'Caste Certificate',
  BANK_PASSBOOK: 'Bank Passbook',
  DRIVING_LICENCE: 'Driving Licence',
  RESUME: 'Resume',
};

export const documentOrder = Object.keys(documentLabels) as DocumentType[];

export function documentName(type: DocumentType) {
  return documentLabels[type] ?? type;
}
