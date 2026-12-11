import { LegalPageTemplate } from "@/components/layout/LegalPageTemplate";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy (Draft)",
  description: "Draft UK cookie and local-storage policy for SHA CoolEase LTD.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPageTemplate
      code="GOVERNANCE // DRAFT DOCUMENT"
      title="COOKIE POLICY"
      description="Overview of strictly necessary storage and optional preference controls."
      path="/cookie-policy"
      sections={[
        {
          heading: "1. Strictly Necessary Storage",
          paragraphs: [
            "This website uses browser localStorage and sessionStorage solely to remember your cookie consent selection and avoid replaying the initial loading sequence during the same browsing session.",
          ],
        },
        {
          heading: "2. Non-Essential Analytics",
          paragraphs: [
            "No third-party advertising or analytics trackers are loaded without explicit user consent and verified analytics configuration.",
          ],
        },
      ]}
    />
  );
}
