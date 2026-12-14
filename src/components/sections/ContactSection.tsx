"use client";

import { Mail, MessageSquare, Phone } from "lucide-react";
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
                Project Consultation
              </p>
              <h2 className="display-section text-ice">
                Let&apos;s Discuss Your Refrigeration Project
              </h2>
              <p className="body text-silver">
                Whether you require remote chillers, a complete cold room installation or
                specialist refrigeration engineering support, contact our team to discuss your
                requirements.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.contact.telephoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-gunmetal bg-charcoal px-4 py-2 text-sm font-semibold text-ice transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Call Our Team</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-gunmetal bg-charcoal px-4 py-2 text-sm font-semibold text-ice transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Email Us</span>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-gunmetal bg-charcoal px-4 py-2 text-sm font-semibold text-ice transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                <MessageSquare className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="space-y-4 border-t border-gunmetal pt-6 text-sm text-silver">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Sales Email
                </span>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-1 inline-block font-medium text-ice hover:text-brand-blue hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  UK Telephone &amp; WhatsApp
                </span>
                <a
                  href={siteConfig.contact.telephoneHref}
                  className="mt-1 inline-block font-medium text-ice hover:text-brand-blue hover:underline"
                >
                  {siteConfig.contact.telephone} ({siteConfig.contact.telephoneIntl})
                </a>
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-steel">
                  Service Area
                </span>
                <p className="mt-1 text-silver">{siteConfig.contact.serviceCoverage}</p>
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
