import type { EvidenceStatus } from './site';

export type FieldVerificationStatus =
  | 'VERIFIED'
  | 'REFERENCE_ONLY'
  | 'CONFLICT'
  | 'MISSING'
  | 'PENDING';

export interface FieldProvenance {
  field: string;
  value: string;
  source: string;
  source_url: string;
  source_type: 'user_confirmed' | 'official_site' | 'reference_site' | 'historical_record';
  verified_at: string;
  verification_status: FieldVerificationStatus;
}

export interface ConflictRecord {
  field: string;
  sourceA: string;
  valueA: string;
  sourceB: string;
  valueB: string;
  resolution: string;
  status: 'CONFLICT';
}

export interface AirportPlan {
  name: string;
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '一次性付费';
  priceText: string;
  actualPrice: number | null;
  monthlyEquivalent: number | null;
  quotaText: string;
  quotaGB: number | null;
  quotaPeriod: '每月重置' | '一次性总流量' | '官网待核实';
  validity: string;
  multiplier: string;
  isNoExpiry: boolean;
  status: FieldVerificationStatus;
  sourceNote: string;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface BrandUpdateLog {
  date: string;
  summary: string;
}

export interface AirportBrand {
  id: string;
  order: number;
  isPrimaryFeatured: boolean; // ONLY true for 01 边缘节点 EdgeNova
  name: string;
  enName: string;
  aliases: string[];
  code: string;
  accent: string;
  logo: string;
  logoVerified: boolean;
  positioning: string;
  summary: string;
  detailedIntro: string[]; // Independent multi-paragraph narrative
  officialUrl: string;
  officialUrls?: string[];
  candidateUrlNote?: string;
  ctaEnabled: boolean;
  urlProtocol: 'HTTPS' | 'HTTP';
  urlVerificationStatus: 'VERIFIED_USER_INPUT' | 'PENDING_MANUAL_VERIFY';

  // B. Pricing & Plans
  plans: AirportPlan[];
  planCount: number;
  minMonthlyPrice: number | null;
  minMonthlyQuota: string | null;
  minQuarterlyPrice: number | null;
  minSemiAnnualPrice: number | null;
  minAnnualPrice: number | null;
  minAnnualQuota: string | null;
  minAnnualMonthlyEq: number | null;
  hasQuarterly: boolean;
  hasSemiAnnual: boolean;
  hasOneTime: boolean;
  minOneTimePrice: number | null;
  minOneTimeQuota: string | null;
  renewalNote: string;
  couponNote: string;
  priceUpdatedAt: string;

  // C. Lines & Nodes
  lineTypes: string[];
  lineSummary: string;
  lineArchitecture: string;
  regions: string[];
  nodeCount: string;
  multiplierNote: string;
  multiEntryNote: string;
  bandwidthNote: string;

  // D. Protocols & Clients (strictly separated)
  protocols: string[];
  clients: string[];
  subscriptionFormat: string;

  // E. Device Compatibility
  devices: string[];

  // F. Service Info
  deviceLimit: string;
  supportChannel: string;
  announcementNote: string;
  refundPolicy: string;
  trialPolicy: string;
  resetPolicy: string;
  subUpdateMethod: string;
  serviceCaveats: string[];

  // G. Scenarios & Selection Guidance
  scenarios: { name: string; detail: string }[];
  planSelectionGuide: string[];
  faqs: BrandFaq[];
  updateLogs: BrandUpdateLog[];

  // Audit & Provenance
  evidenceStatus: EvidenceStatus;
  snapshotDate: string;
  verifiedAt: string;
  sourceRef: string;
  categories: string[];
  conflicts: ConflictRecord[];
  fieldStatuses: Record<string, FieldVerificationStatus>;
  provenance: FieldProvenance[];
}
