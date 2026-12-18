// ─── Shared Types for repaint.com ─────────────────────────────────────────────

// User Roles
export type UserRole = "CUSTOMER" | "PAINTER" | "CONTRACTOR" | "VENDOR" | "ADMIN";

// KYC Status
export type KYCStatus = "PENDING" | "UNDER_REVIEW" | "VERIFIED" | "REJECTED";

// Project Types
export type ConstructionType = "COMMERCIAL" | "NON_COMMERCIAL";
export type PaintSurface    = "INTERIOR" | "EXTERIOR" | "BOTH";
export type ProjectStatus   = "DRAFT" | "OPEN" | "QUOTED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

// ─── User / Profile ────────────────────────────────────────────────────────────
export interface BaseUser {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: Date;
}

// ─── Location / Geofencing ─────────────────────────────────────────────────────
export interface GeoLocation {
  lat: number;
  lng: number;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface ServiceZone {
  center: GeoLocation;
  radiusKm: number;        // service radius in kilometres
}

// ─── KYC Documents ────────────────────────────────────────────────────────────
export interface KYCDocument {
  id: string;
  userId: string;
  docType: "AADHAR" | "PAN" | "GSTIN" | "TRADE_LICENSE" | "INSURANCE" | "OTHER";
  docNumber: string;
  fileUrl: string;
  verifiedAt?: Date;
  status: KYCStatus;
}

// ─── Painter Profile ───────────────────────────────────────────────────────────
export interface PainterProfile {
  id: string;
  userId: string;
  experience: number;       // years
  specializations: string[];// e.g. ["Texture", "Wall Art", "Waterproofing"]
  serviceZone: ServiceZone;
  rating: number;
  totalJobs: number;
  portfolioImages: string[];
  dailyRate: number;        // INR per day
  kyc: KYCDocument[];
  kycStatus: KYCStatus;
  isAvailable: boolean;
}

// ─── Contractor Profile ────────────────────────────────────────────────────────
export interface ContractorProfile {
  id: string;
  userId: string;
  companyName: string;
  teamSize: number;
  serviceZone: ServiceZone;
  rating: number;
  totalProjects: number;
  portfolioImages: string[];
  pricePerSqFt: number;    // INR per sq ft
  kyc: KYCDocument[];
  kycStatus: KYCStatus;
  services: string[];       // ["Residential", "Commercial", "Industrial"]
}

// ─── Paint Vendor / Brand ──────────────────────────────────────────────────────
export interface PaintBrand {
  id: string;
  name: string;             // e.g. "Asian Paints", "Berger", "Nerolac"
  logoUrl: string;
}

export interface PaintProduct {
  id: string;
  brandId: string;
  name: string;
  category: "INTERIOR" | "EXTERIOR" | "PRIMER" | "TEXTURE" | "WATERPROOF" | "ENAMEL";
  pricePerLitre: number;   // INR
  coveragePerLitre: number;// sq ft per litre
  colors: string[];
  imageUrl: string;
  description: string;
}

export interface VendorProfile {
  id: string;
  userId: string;
  shopName: string;
  brands: string[];         // brand IDs they stock
  products: PaintProduct[];
  serviceZone: ServiceZone;
  rating: number;
  kyc: KYCDocument[];
  kycStatus: KYCStatus;
  deliveryAvailable: boolean;
}

// ─── Project / Estimation ──────────────────────────────────────────────────────
export interface ProjectEstimation {
  constructionType: ConstructionType;
  surface: PaintSurface;
  lengthFt: number;
  widthFt: number;
  heightFt: number;
  rooms: number;
  coats: number;            // number of paint coats
  includePrimer: boolean;
  totalAreaSqFt: number;
  paintLitresRequired: number;
  estimatedPaintCost: number;
  estimatedLabourCost: number;
  estimatedTotalCost: number;
}

export interface Project {
  id: string;
  customerId: string;
  title: string;
  description: string;
  location: GeoLocation;
  estimation: ProjectEstimation;
  selectedPainterId?: string;
  selectedContractorId?: string;
  selectedVendorId?: string;
  selectedProducts: string[];
  status: ProjectStatus;
  startDate?: Date;
  endDate?: Date;
  quotes: Quote[];
  createdAt: Date;
}

export interface Quote {
  id: string;
  projectId: string;
  providerId: string;      // painter or contractor
  providerType: "PAINTER" | "CONTRACTOR";
  amount: number;
  timeline: number;        // days
  notes: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  createdAt: Date;
}

// ─── Review ───────────────────────────────────────────────────────────────────
export interface Review {
  id: string;
  projectId: string;
  reviewerId: string;
  targetId: string;
  targetType: "PAINTER" | "CONTRACTOR" | "VENDOR";
  rating: number;          // 1-5
  comment: string;
  createdAt: Date;
}
