// User Types
export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
}

export enum Province {
  WESTERN_CAPE = 'WesternCape',
  EASTERN_CAPE = 'EasternCape',
  KWAZULU_NATAL = 'KwaZuluNatal',
  GAUTENG = 'Gauteng',
  FREE_STATE = 'FreeState',
  NORTH_WEST = 'NorthWest',
  NORTHERN_CAPE = 'NorthernCape',
  MPUMALANGA = 'Mpumalanga',
  LIMPOPO = 'Limpopo',
  OUTSIDE_SA = 'OutsideSA',
}

export enum ResidentialStatus {
  SA = 'SA',
  OTHER = 'Other',
  UNKNOWN = 'Unknown',
}

export enum PopulationGroup {
  AFRICAN = 'AFRICAN',
  COLOURED = 'COLOURED',
  INDIAN_ASIAN = 'INDIAN_ASIAN',
  WHITE = 'WHITE',
  OTHER = 'OTHER',
}

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export interface User {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  preferredName?: string;
  title?: string;
  email: string;
  phone?: string;
  passwordHash?: string;
  role: UserRole;
  dateOfBirth?: string;
  nationality?: string;
  city?: string;
  postalCode?: string;
  province?: Province;
  residentialStatus?: ResidentialStatus;
  languages?: {
    home: string;
    other: string[];
  };
  populationGroup?: PopulationGroup;
  disabilities?: {
    none: boolean;
    sight: boolean;
    hearing: boolean;
    speech: boolean;
    physical: boolean;
    other?: string;
  };
  profileImageUrl?: string;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

// Application Types
export enum ApplicationType {
  CLM_MEMBERSHIP = 'CLM_MEMBERSHIP',
  BIBLE_SCHOOL = 'BIBLE_SCHOOL',
}

export enum ApplicationStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface ApplicationAttachment {
  fileUrl: string;
  fileName: string;
  mimeType: string;
  size: number;
}

export interface Application {
  id: string;
  userId?: string;
  applicationType: ApplicationType;
  formData: Record<string, any>;
  attachments: ApplicationAttachment[];
  status: ApplicationStatus;
  adminNotes?: string;
  reviewerId?: string;
  submittedAt?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
  referenceNumber: string;
}

// Bible School Session Types
export enum MeetingType {
  TEAMS = 'TEAMS',
  ZOOM = 'ZOOM',
  GOOGLE_MEET = 'GOOGLE_MEET',
  IN_PERSON = 'IN_PERSON',
  OTHER = 'OTHER',
}

export interface BibleSchoolSession {
  id: string;
  title: string;
  description: string;
  startDatetime: string;
  endDatetime: string;
  meetingLink: string;
  meetingType: MeetingType;
  location?: string;
  capacity?: number;
  materials: Array<{ fileUrl: string; fileName: string }>;
  isCancelled: boolean;
  createdBy: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  startDatetime: string;
  endDatetime: string;
  location?: string;
  meetingLink?: string;
  posterUrl?: string;
  ticketing: {
    paid: boolean;
    priceCents?: number;
    currency?: string;
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// Attendance Types
export enum AttendanceMethod {
  JOIN_BUTTON = 'JOIN_BUTTON',
  MANUAL = 'MANUAL',
  AUTO_IMPORT = 'AUTO_IMPORT',
}

export interface Attendance {
  id: string;
  userId: string;
  sessionId?: string;
  eventId?: string;
  joinedAt: string;
  method: AttendanceMethod;
  recordedBy?: string;
}

// Partner Types
export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  website: string;
  description: string;
  contactEmail: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

// Post Types
export enum PostType {
  VERSE = 'VERSE',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  TESTIMONY = 'TESTIMONY',
  PRAYER_REQUEST = 'PRAYER_REQUEST',
  GENERAL = 'GENERAL',
}

export interface Post {
  id: string;
  authorId: string;
  type: PostType;
  title: string;
  content: string;
  imageUrl?: string;
  isPublished: boolean;
  publishAt?: string;
  allowComments: boolean;
  createdAt: string;
  updatedAt: string;
}

// Donation Types
export enum DonationProvider {
  STRIPE = 'STRIPE',
  PAYFAST = 'PAYFAST',
  PAYPAL = 'PAYPAL',
  OTHER = 'OTHER',
}

export enum DonationStatus {
  PENDING = 'PENDING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export interface Donation {
  id: string;
  userId?: string;
  donorName: string;
  donorEmail: string;
  amountCents: number;
  currency: string;
  provider: DonationProvider;
  providerPaymentId: string;
  status: DonationStatus;
  metadata?: Record<string, any>;
  receiptUrl?: string;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
}

// Resource Types
export enum ResourceVisibility {
  PUBLIC = 'PUBLIC',
  MEMBERS = 'MEMBERS',
  ADMINS = 'ADMINS',
}

export interface Resource {
  id: string;
  title: string;
  fileUrl: string;
  type: string;
  visibility: ResourceVisibility;
  createdBy: string;
  createdAt: string;
}

// Form Types
export interface CLMFormData {
  // Step 1 - Personal Info
  nationalId: string;
  nationality: string;
  title?: string;
  initials?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  preferredName?: string;
  dateOfBirth: string;
  gender: Gender;
  city?: string;
  postalCode?: string;
  province: Province;
  residentialStatus: ResidentialStatus;
  phone: string;
  email: string;
  languageHome: string;
  otherLanguages: string[];
  populationGroup: PopulationGroup;
  disability: {
    none: boolean;
    sight: boolean;
    hearing: boolean;
    speech: boolean;
    physical: boolean;
    other?: string;
  };
  
  // Step 2 - Ministry Involvement
  currentMinistryName?: string;
  denomination?: string;
  ministryType: string[];
  ministryPosition?: string;
  ministryWeb?: string;
  yearsPartTime: number;
  yearsFullTime: number;
  primaryIncomeSource: string;
  
  // Step 3 - Qualifications & References
  highSchool?: string;
  highestMinistryQualification?: string;
  highestOtherQualification?: string;
  otherTraining?: string;
  referenceName: string;
  referenceSurname: string;
  referenceContact: string;
  referenceTitle?: string;
  referenceEmail: string;
  attachments: ApplicationAttachment[];
  declarationSigned: string;
  declarationDate: string;
}

export interface BibleSchoolFormData {
  // Step A - Personal
  fullName: string;
  idNumber: string;
  gender: Gender;
  maritalStatus: string;
  contactNumber: string;
  email: string;
  physicalAddress: string;
  country: string;
  
  // Step B - Spiritual Background
  dateAcceptedChrist?: string;
  baptized: boolean;
  baptizedDate?: string;
  attendLocalChurch: boolean;
  churchName?: string;
  denomination?: string;
  pastorName?: string;
  serveInMinistry: boolean;
  ministryDescription?: string;
  
  // Step C - Leadership Interests
  whyJoin: string;
  leadershipRoles: Array<{ role: string; description: string }>;
  previousLeadershipExperience?: string;
  
  // Step D - Vision & Calling
  callingStatement: string;
  leadershipAmbitions?: string;
  
  // Step E - References & Fees
  refereeName: string;
  refereeContact: string;
  relationship: string;
  signature: string;
  date: string;
  registrationOption: 'withACRP' | 'withoutACRP';
  attachments: ApplicationAttachment[];
  paymentReceived?: boolean;
}

