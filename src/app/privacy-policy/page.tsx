import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy (Draft)",
  description: "Draft UK GDPR privacy notice for SHA CoolEase LTD.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      code="GOVERNANCE // DRAFT DOCUMENT"
      title="PRIVACY POLICY"
      description="UK GDPR and Data Protection Act 2018 draft notice governing project enquiries and website communications."
      path="/privacy-policy"
      sections={[
        {
          heading: "1. Data Controller",
          paragraphs: [
            "This draft privacy notice applies to SHA CoolEase LTD. Registered office address and Data Protection contact details must be finalised before commercial launch.",
          ],
        },
        {
          heading: "2. Information Collected",
          paragraphs: [
            "When you submit an engineering quotation or contact form, we collect your name, company name, work email address, telephone number, UK project location, service requirements and optional drawing metadata.",
          ],
        },
        {
          heading: "3. Lawful Basis & Retention",
          paragraphs: [
            "Personal information submitted via enquiry forms is processed strictly to respond to your technical request or prepare pre-contractual engineering proposals under UK GDPR Article 6(1)(b) and 6(1)(f).",
          ],
        },
        {
          heading: "4. Your UK GDPR Rights",
          paragraphs: [
            "You retain the right to request access, rectification, erasure or restriction of your personal data, and to lodge a complaint with the UK Information Commissioner's Office (ICO).",
          ],
        },
      ]}
    />
  );
}
