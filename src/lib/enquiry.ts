import { siteConfig } from "@/config/site";
import type { ClientEnquiryValues } from "@/lib/validation";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Formats a complete, human-readable engineering enquiry message from validated
 * quote form values and optional selected local documents.
 */
export function formatEnquiryMessage(values: ClientEnquiryValues, files: File[] = []): string {
  const sections: string[] = [
    "Hello SHA CoolEase Team,",
    "",
    "I would like to enquire about your refrigeration services.",
    "",
    "CUSTOMER DETAILS",
    `Full name: ${values.name.trim()}`,
    `Company name: ${values.company.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone number: ${values.telephone.trim()}`,
    "",
    "PROJECT DETAILS",
    `Required service: ${values.service}`,
    `Industry: ${values.industry}`,
    `Location: ${values.location.trim()}`,
    ...(values.cabinetType?.trim() ? [`Cabinet type: ${values.cabinetType.trim()}`] : []),
    ...(values.cabinetQuantity?.trim() ? [`Cabinet quantity / run: ${values.cabinetQuantity.trim()}`] : []),
    ...(values.coldRoomType?.trim() ? [`Cold room type: ${values.coldRoomType.trim()}`] : []),
    ...(values.roomDimensions?.trim() ? [`Approximate dimensions: ${values.roomDimensions.trim()}`] : []),
    ...(values.targetTemperature?.trim() ? [`Target temperature: ${values.targetTemperature.trim()}`] : []),
    `Timeline: ${values.timeline}`,
    `Preferred contact method: ${values.preferredContact}`,
    "",
    "PROJECT REQUIREMENTS",
    values.description.trim(),
  ];

  if (files.length > 0) {
    sections.push("", "SUPPORTING DOCUMENTS");
    for (const file of files) {
      sections.push(`- ${file.name} (${formatBytes(file.size)})`);
    }
    sections.push(
      "Note: Please attach the selected document(s) above manually before sending (direct links cannot attach local files automatically)."
    );
  } else if (values.attachmentName?.trim()) {
    sections.push("", "SUPPORTING DOCUMENTS", `- ${values.attachmentName.trim()}`);
  }

  sections.push("", "Kind regards,", values.name.trim());
  return sections.join("\n");
}

/**
 * Constructs a properly encoded mailto URL targeting the official sales email.
 */
export function buildMailtoUrl(values: ClientEnquiryValues, files: File[] = []): string {
  const subject = `Project Enquiry — ${values.service}`;
  const body = formatEnquiryMessage(values, files);
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Constructs a WhatsApp Click-to-Chat URL pre-filled with the formatted enquiry.
 */
export function buildWhatsAppUrl(values: ClientEnquiryValues, files: File[] = []): string {
  const text = formatEnquiryMessage(values, files);
  return `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
}
