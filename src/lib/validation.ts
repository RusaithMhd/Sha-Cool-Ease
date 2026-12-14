import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Remote Chillers",
  "Cold Rooms",
  "Refrigeration Engineering",
  "Commercial Refrigeration",
  "Industrial Refrigeration",
  "Cold Room Solutions",
  "Installation and Commissioning",
  "Service and Maintenance",
  "Energy Efficiency",
  "General Enquiry",
] as const;

export const INDUSTRY_OPTIONS = [
  "Food & Beverage",
  "Retail",
  "Hospitality",
  "Cold Storage",
  "Logistics",
  "Manufacturing",
  "Healthcare",
  "Other",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediate / Urgent Assessment",
  "Within 1 Month",
  "1–3 Months",
  "3–6 Months",
  "Planning / Budgetary Enquiry",
] as const;

export const CONTACT_METHOD_OPTIONS = ["Email", "Telephone", "Either"] as const;

export const quoteFormSchema = z.object({
  // Step 1
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().min(2, "Please enter your company or organisation name.").max(140),
  email: z.string().trim().email("Please provide a valid email address.").max(180),
  telephone: z
    .string()
    .trim()
    .min(7, "Please enter a valid UK or international contact number.")
    .max(30),
  // Step 2
  service: z.enum(SERVICE_OPTIONS),
  industry: z.enum(INDUSTRY_OPTIONS),
  location: z.string().trim().min(2, "Please specify the UK project town or postcode.").max(140),
  description: z
    .string()
    .trim()
    .min(15, "Please provide a brief summary of your cooling or cold-room requirements.")
    .max(3000),
  // Optional solution-specific fields
  cabinetType: z.string().trim().max(120).optional(),
  cabinetQuantity: z.string().trim().max(80).optional(),
  coldRoomType: z.string().trim().max(120).optional(),
  roomDimensions: z.string().trim().max(120).optional(),
  targetTemperature: z.string().trim().max(80).optional(),
  // Step 3
  timeline: z.enum(TIMELINE_OPTIONS),
  preferredContact: z.enum(CONTACT_METHOD_OPTIONS),
  attachmentName: z.string().max(180).optional(),
  attachmentSize: z
    .number()
    .max(10 * 1024 * 1024)
    .optional(),
  privacyAccepted: z.boolean().refine((val) => val === true, {
    message: "Please confirm the privacy acknowledgement before submitting.",
  }),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().max(0).optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

/**
 * Client-side enquiry schema omitting legacy server honeypot fields so browser
 * autofill on hidden inputs cannot block local communication actions.
 */
export const clientEnquirySchema = quoteFormSchema.omit({ website: true });
export type ClientEnquiryValues = z.infer<typeof clientEnquirySchema>;
