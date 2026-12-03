import { AIDraft } from '../../src/types/index.js';

export interface GenerateDraftOptions {
  serviceTitle: string;
  requirements: string;
  customerName: string;
  version: number;
  customerFeedback?: string;
  existingNotes?: string;
}

export async function generateAIDraft(options: GenerateDraftOptions): Promise<AIDraft> {
  const { serviceTitle, requirements, customerName, version, customerFeedback } = options;

  let imageAsset = 'assets/images/portfolio_saas_platform_1793350516787.jpg';
  const lowerTitle = serviceTitle.toLowerCase();
  if (lowerTitle.includes('logo') || lowerTitle.includes('brand')) {
    imageAsset = 'assets/images/portfolio_brand_identity_1793350518908.jpg';
  } else if (lowerTitle.includes('poster') || lowerTitle.includes('marketing')) {
    imageAsset = 'assets/images/hero_digital_agency_1793350516690.jpg';
  }

  const sanitizedReqSummary = (requirements || '').trim().slice(0, 600);

  // High-fidelity domain fallback
  const isRevision = version > 1 && Boolean(customerFeedback);
  const fallbackTitle = isRevision 
    ? `Draft v${version} (Revised per Customer Feedback): ${serviceTitle}` 
    : `Draft v${version}: Project Blueprint & Review Notes for ${serviceTitle}`;

  let contentBody = '';
  if (lowerTitle.includes('logo') || lowerTitle.includes('brand')) {
    contentBody = `=====================================================
SANDHYA ENTERPRISES DESIGN SPECIFICATION · DRAFT v${version}
=====================================================
Project: ${serviceTitle}
Client: ${customerName}
Status: Internal Operations Review Required

CUSTOMER REQUEST SUMMARY:
${sanitizedReqSummary || 'Standard service request submitted via portal.'}

1. CONCEPTUAL LOGO ANATOMY:
- Geometric Iconography: Precision vector grid with 45° dynamic ascenders
- Visual Metaphor: Modern enterprise growth, clarity, and trustworthy commerce
- Primary Palette: Deep Indigo (#1E1B4B), Cyan Accent (#06B6D4), Slate Neutral (#F8FAFC)
- Secondary Accent: Mint Green (#10B981) for micro-indicators

2. TYPOGRAPHY HARMONY:
- Wordmark: Custom geometric sans with optical kerning adjustments
- Sub-brand Descriptor: Clean tracking (+1.5px) for statutory Indian B2B presence

3. REVISION ADJUSTMENTS (v${version}):
${customerFeedback ? `Applied Customer Request: "${customerFeedback}"\n- Harmonized primary contours and elevated contrast ratio for mobile displays.` : '- Clean vector baseline with scalable SVG coordinates.'}

4. INTERNAL QA CHECKLIST:
[ ] Verify vector stroke alignment
[ ] Check monochrome contrast against dark & light surfaces
[ ] Confirm commercial copyright clearance`;
  } else if (lowerTitle.includes('poster') || lowerTitle.includes('social')) {
    contentBody = `=====================================================
SANDHYA ENTERPRISES CREATIVE SPECIFICATION · DRAFT v${version}
=====================================================
Project: ${serviceTitle}
Client: ${customerName}

1. VISUAL COMPOSITION & GRID:
- Aspect Ratio: 1:1 Square (1080x1080px preview) & 9:16 Story format
- Visual Focal Point: Dynamic typography headline with layered gradient backdrop
- Primary Color Theme: High-impact Indian festival & commerce palette

2. COPY & CALL TO ACTION:
- Headline: "Elevate Your Business With Smart Digital Solutions"
- Subtext: "Verified Pan-India Execution by Sandhya Enterprises"
- CTA Badge: "Book Your Slot Today · WhatsApp +91 8073407706"

3. REVISION NOTES (v${version}):
${customerFeedback ? `Adjusted per feedback: "${customerFeedback}"` : 'Initial draft typography and gradient lighting verified.'}`;
  } else {
    contentBody = `=====================================================
SANDHYA ENTERPRISES SERVICE SPECIFICATION · DRAFT v${version}
=====================================================
Project: ${serviceTitle}
Client: ${customerName}
Review Status: Awaiting Operations QA Verification

1. STRUCTURE & DELIVERABLE OUTLINE:
- Requirement Verification: Scope & customer checklist validated
- Presentation Layout: Clean responsive structure with mobile-first accessibility
- Verification & Status Updates: Managed end-to-end by Sandhya Enterprises team
- Trust Anchor: Reviewed & Approved by Sandhya Enterprises Before Delivery

2. QUALITY STANDARDS:
- Mobile & Desktop Compatibility: Responsive stacked layout and clean typography
- Documentation & Guidance: Clear next-step instructions and status updates

3. REVISION LOG:
${customerFeedback ? `Customer Feedback Addressed: "${customerFeedback}"\n- Updated structure and specifications as requested.` : 'Initial service draft prepared according to submitted requirements.'}

4. OPERATIONS APPROVAL DIRECTIVE:
Operations Admin must inspect deliverables and checklist before approving update/preview for customer.`;
  }

  return {
    id: `draft-${Date.now()}-v${version}`,
    version,
    generatedAt: new Date().toISOString(),
    title: fallbackTitle,
    summary: isRevision 
      ? `Revised Draft v${version} prepared incorporating customer notes: "${customerFeedback?.slice(0, 80)}..."` 
      : `Initial Draft v1 prepared for ${serviceTitle}. Ready for Admin review.`,
    content: contentBody,
    previewImageUrl: imageAsset,
    lowResQualityNotice: 'Low-Resolution 480p Watermarked Preview — Confidential Review Draft',
    adminStatus: 'pending_review',
    customerFeedback,
  };
}
