import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions (Draft)",
  description: "Draft website terms and conditions for SHA CoolEase LTD.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageTemplate
      code="GOVERNANCE // DRAFT DOCUMENT"
      title="TERMS & CONDITIONS"
      description="Draft terms governing use of the SHA CoolEase LTD website and conceptual engineering materials."
      path="/terms"
      sections={[
        {
          heading: "1. Conceptual Visualisations & Specifications",
          paragraphs: [
            "3D models, exploded mechanical animations and conceptual refrigeration cycle diagrams presented on this website are for technical demonstration only and do not constitute certified site-specific engineering drawings.",
          ],
        },
        {
          heading: "2. Quotations & Site Surveys",
          paragraphs: [
            "Formal commercial quotations remain subject to on-site technical survey, load verification and written contractual terms agreed with SHA CoolEase LTD.",
          ],
        },
        {
          heading: "3. Governing Law",
          paragraphs: ["These draft terms are governed by the laws of England and Wales."],
        },
      ]}
    />
  );
}
