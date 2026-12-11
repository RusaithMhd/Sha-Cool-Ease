"use client";

import { RevealText } from "@/components/animations/RevealText";
import { MultiStepQuoteForm } from "@/components/forms/MultiStepQuoteForm";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section
      id="contact-section"
      aria-label="Request a Refrigeration Engineering Quote"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <RevealText>
              <p className="tech-label text-steel">11 / PROJECT INITIATION</p>
              <h2 className="display-section mt-4 text-ice">
                Let&apos;s Engineer
                <br />
                What&apos;s Next.
              </h2>
            </RevealText>

            <p className="body max-w-md text-silver/85 leading-[1.7]">
              Discuss your refrigeration requirements with our team. Share your room dimensions,
              cooling duty or servicing needs to receive a structured engineering response.
            </p>

            <div className="space-y-5 border-t border-gunmetal/50 pt-8 body text-silver/85">
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">CORPORATE ENTITY</span>
                <p className="mt-2 text-ice">{siteConfig.legalName} · United Kingdom</p>
              </div>
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">SALES EMAIL</span>
                <p className="mt-2 text-ice">
                  <a
                    href={siteConfig.contact.emailHref}
                    className="transition-colors hover:text-brand-cyan hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              </div>
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">TELEPHONE</span>
                <p className="mt-2 text-ice">
                  <a
                    href={siteConfig.contact.telephoneHref}
                    className="transition-colors hover:text-brand-cyan hover:underline"
                  >
                    {siteConfig.contact.telephone}
                  </a>
                </p>
              </div>
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">SERVICE COVERAGE</span>
                <p className="mt-2 text-silver/80">{siteConfig.contact.serviceCoverage}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MultiStepQuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
