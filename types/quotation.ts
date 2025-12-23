export interface LineItem {
  id: string;
  number: string;
  title: string;
  description?: string;
  price: number | null; // null means "-" (included in other items)
  quantity?: number | null; // Optional quantity field
  useQuantity?: boolean; // Toggle to enable/disable quantity
}

export type PaymentTermsOption = 
  | '100% on completion'
  | '100% on project start'
  | '40/60'
  | '50/50'
  | '60/40';

export interface PaymentTerms {
  option: PaymentTermsOption;
  revisions: string;
}

export interface PaymentAccountDetails {
  bankName?: string;
  accountNumber?: string;
  accountHolderName?: string;
  branch?: string;
  swiftCode?: string;
}

export interface QuotationData {
  // Logo
  logoUrl?: string;
  
  // Project details
  title: string;
  date: string;
  validUntil: string;
  
  // Description
  description: string;
  
  // Line items
  lineItems: LineItem[];
  
  // Payment terms
  paymentTerms: PaymentTerms;
  
  // Additional notes
  additionalNotes: string[];
  
  // Payment account details
  paymentAccountDetails: PaymentAccountDetails;
  
  // Issued by/for
  issuedBy: {
    name: string;
    email: string;
    phone?: string;
  };
  issuedFor: {
    name: string;
    email?: string;
    phone?: string;
  };
}

export const defaultQuotationData: QuotationData = {
  title: "High-Resolution Image Processing & Layout",
  date: (() => {
    const date = new Date();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`; // Format: "Dec 03, 2025"
  })(),
  validUntil: "-",
  description: "Enhancement of existing digital imagery to production-grade resolution. Scope includes advanced AI-assisted upscaling to preserve texture fidelity, manual pixel manipulation for artifact removal, and vector-based text integration for final output.",
  lineItems: [
    { id: "1", number: "01", title: "High-Fidelity Upscaling", price: 7500.00, quantity: null, useQuantity: false },
    { id: "2", number: "02", title: "Manual retouching, noise reduction, and sharpening", price: null, quantity: null, useQuantity: false },
    { id: "3", number: "03", title: "Typography & Layout", price: null, quantity: null, useQuantity: false },
    { id: "4", number: "04", title: "Final Export & Formatting", price: null, quantity: null, useQuantity: false },
  ],
  paymentTerms: {
    option: '100% on completion',
    revisions: "Includes 3 round of text/layout adjustments.",
  },
  additionalNotes: [
    "Source Quality: Output quality is dependent on the clarity of the original source file provided.",
    "Deliverables: Final files will be delivered in [Target Resolution, e.g., 300 DPI] suitable for [Print/ Large Display].",
  ],
  paymentAccountDetails: {
    bankName: "",
    accountNumber: "",
    accountHolderName: "",
    branch: "",
    swiftCode: "",
  },
  logoUrl: "",
  issuedBy: {
    name: "SHADURSHAN AJAI S",
    email: "shadurshan02@gmail.com",
    phone: "",
  },
  issuedFor: {
    name: "PRANAVAN",
    email: "",
    phone: "",
  },
};

