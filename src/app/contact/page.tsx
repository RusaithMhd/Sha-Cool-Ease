import { PageHero } from "@/components/layout/PageHero";
import { MultiStepQuoteForm } from "@/components/forms/MultiStepQuoteForm";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact — UK Refrigeration Engineering",
  description:
    "Contact SHA CoolEase LTD for commercial and industrial refrigeration enquiries across the United Kingdom.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Contact / SHA CoolEase LTD"
        title="Talk with our team."
        description="Speak directly with our team regarding commercial cooling, cold rooms, industrial plant or planned maintenance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="border border-gunmetal bg-pure p-6 space-y-5">
                <div>
                  <span className="tech-label text-steel">CORPORATE ENTITY</span>
                  <p className="mt-1 text-base text-ice">{siteConfig.legalName}</p>
                </div>
                <div>
                  <span className="tech-label text-steel">SALES EMAIL</span>
                  <p className="mt-1 text-sm text-ice">
                    <a
                      href={siteConfig.contact.emailHref}
                      className="underline transition-colors hover:text-brand-cyan"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                </div>
                <div>
                  <span className="tech-label text-steel">TELEPHONE</span>
                  <p className="mt-1 text-sm text-ice">
                    <a
                      href={siteConfig.contact.telephoneHref}
                      className="underline transition-colors hover:text-brand-cyan"
                    >
                      {siteConfig.contact.telephone}
                    </a>
                  </p>
                </div>
                <div>
                  <span className="tech-label text-steel">REGISTERED ADDRESS</span>
                  <p className="mt-1 text-sm text-silver">{siteConfig.contact.address}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <MultiStepQuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
