import { zipSync, strToU8 } from "fflate";
import { siteConfig } from "@/config/site";
import { formatEnquiryMessage } from "@/lib/enquiry";
import type { ClientEnquiryValues } from "@/lib/validation";

export const MAX_ENQUIRY_FILES = 3;
export const MAX_ENQUIRY_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_ENQUIRY_EXTENSIONS = [
  ".pdf",
  ".dwg",
  ".dxf",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
] as const;

const DISALLOWED_MIME_PREFIXES = ["application/x-msdownload", "application/x-sh", "text/javascript"];

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Validates incoming files against extension, MIME safety (allowing generic CAD types),
 * per-file size (10 MB), count (3 max), and duplicate rules.
 */
export function validateEnquiryFiles(
  incoming: FileList | File[],
  existing: File[]
): { accepted: File[]; errors: string[] } {
  const incomingList = Array.from(incoming);
  const accepted: File[] = [...existing];
  const errors: string[] = [];

  for (const file of incomingList) {
    if (accepted.length >= MAX_ENQUIRY_FILES) {
      errors.push(`Maximum of ${MAX_ENQUIRY_FILES} supporting documents allowed.`);
      break;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_ENQUIRY_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const mimeLower = (file.type || "").toLowerCase();
    const hasDisallowedMime = DISALLOWED_MIME_PREFIXES.some((prefix) =>
      mimeLower.startsWith(prefix)
    );

    if (!hasAllowedExt || hasDisallowedMime) {
      errors.push(
        `"${file.name}" is not a supported format (PDF, DWG, DXF, JPG, JPEG, PNG, WEBP).`
      );
      continue;
    }

    if (file.size <= 0) {
      errors.push(`"${file.name}" appears to be empty.`);
      continue;
    }

    if (file.size > MAX_ENQUIRY_FILE_BYTES) {
      errors.push(`"${file.name}" exceeds the 10 MB per-file limit.`);
      continue;
    }

    const isDuplicate = accepted.some(
      (existingFile) => existingFile.name === file.name && existingFile.size === file.size
    );
    if (isDuplicate) {
      errors.push(`"${file.name}" is already selected.`);
      continue;
    }

    accepted.push(file);
  }

  return { accepted, errors };
}

/**
 * Builds the exact ShareData payload used for both capability detection and sharing.
 */
export function buildSharePayload(values: ClientEnquiryValues, files: File[]): ShareData {
  return {
    title: `SHA CoolEase LTD — ${values.service}`,
    text: formatEnquiryMessage(values, files),
    files,
  };
}

/**
 * Checks whether the current secure browser context supports Web Share API
 * for the exact ShareData payload including the selected File objects.
 */
export function canShareFilesNatively(
  files: File[],
  values?: ClientEnquiryValues
): boolean {
  if (files.length === 0) return false;
  if (typeof window === "undefined" || !window.isSecureContext) return false;
  if (typeof navigator === "undefined") return false;
  if (typeof navigator.share !== "function" || typeof navigator.canShare !== "function") {
    return false;
  }

  try {
    const payload: ShareData = values
      ? buildSharePayload(values, files)
      : { title: "SHA CoolEase LTD Enquiry", text: "Engineering enquiry", files };
    return navigator.canShare(payload);
  } catch {
    return false;
  }
}

export type NativeShareOutcome =
  | { status: "shared" }
  | { status: "cancelled" }
  | { status: "error"; message: string };

/**
 * Calls navigator.share synchronously from a user interaction (caller must not await
 * before invoking this function so transient user activation is preserved).
 */
export function startNativeShare(
  values: ClientEnquiryValues,
  files: File[]
): Promise<NativeShareOutcome> {
  if (typeof window === "undefined" || !window.isSecureContext) {
    return Promise.resolve({
      status: "error",
      message: "Native sharing requires a secure HTTPS browser context.",
    });
  }

  const shareData = buildSharePayload(values, files);
  if (
    typeof navigator === "undefined" ||
    typeof navigator.share !== "function" ||
    typeof navigator.canShare !== "function"
  ) {
    return Promise.resolve({
      status: "error",
      message: "Your browser does not support sharing these documents.",
    });
  }

  try {
    if (!navigator.canShare(shareData)) {
      return Promise.resolve({
        status: "error",
        message: "Your browser does not support sharing these documents.",
      });
    }
  } catch {
    return Promise.resolve({
      status: "error",
      message: "Your browser does not support sharing these documents.",
    });
  }

  return navigator
    .share(shareData)
    .then((): NativeShareOutcome => ({ status: "shared" }))
    .catch((err: unknown): NativeShareOutcome => {
      const name = err instanceof Error ? err.name : "";
      if (name === "AbortError") {
        return { status: "cancelled" };
      }
      if (name === "NotAllowedError") {
        return {
          status: "error",
          message:
            "Browser blocked the share sheet. Please tap Share again or use Download enquiry package.",
        };
      }
      if (name === "InvalidStateError") {
        return {
          status: "error",
          message: "Another share sheet is already open. Please complete or close it first.",
        };
      }
      if (name === "TypeError" || name === "DataError") {
        return {
          status: "error",
          message:
            "Your browser cannot share these file types directly. Use Download enquiry package instead.",
        };
      }
      return {
        status: "error",
        message:
          "Unable to open the native share sheet. Use Email, WhatsApp, or Download enquiry package below.",
      };
    });
}

function sanitizeZipEntryName(rawName: string, usedNames: Set<string>): string {
  const safeBase = rawName.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim() || "document";
  const normalized = safeBase.replace(/^\.+/, "") || "document";
  if (!usedNames.has(normalized)) {
    usedNames.add(normalized);
    return normalized;
  }

  const dotIdx = normalized.lastIndexOf(".");
  const stem = dotIdx > 0 ? normalized.slice(0, dotIdx) : normalized;
  const ext = dotIdx > 0 ? normalized.slice(dotIdx) : "";

  let counter = 2;
  while (usedNames.has(`${stem}-${counter}${ext}`)) {
    counter += 1;
  }
  const unique = `${stem}-${counter}${ext}`;
  usedNames.add(unique);
  return unique;
}

/**
 * Generates a client-side ZIP archive containing 01-Enquiry-Summary.txt and
 * Supporting-Documents/ with all original selected files without server uploads.
 */
export async function generateEnquiryZipBlob(
  values: ClientEnquiryValues,
  files: File[]
): Promise<{ blob: Blob; filename: string }> {
  const entries: Record<string, Uint8Array> = {};
  const usedNames = new Set<string>();

  const summaryHeader = [
    "SHA CoolEase LTD — Engineering Enquiry Package",
    `Prepared: ${new Date().toISOString()}`,
    `Official Sales Email: ${siteConfig.contact.email}`,
    `Official UK Telephone / WhatsApp: ${siteConfig.contact.telephoneIntl}`,
    "------------------------------------------------------------",
    "",
  ].join("\n");

  entries["01-Enquiry-Summary.txt"] = strToU8(
    summaryHeader + formatEnquiryMessage(values, files)
  );

  for (const file of files) {
    const buffer = await file.arrayBuffer();
    const entryName = sanitizeZipEntryName(file.name, usedNames);
    entries[`Supporting-Documents/${entryName}`] = new Uint8Array(buffer);
  }

  const zipped = zipSync(entries, { level: 1 });
  const zipBytes = new Uint8Array(zipped.byteLength);
  zipBytes.set(zipped);

  const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const filename = `SHA-CoolEase-Enquiry-${dateStamp}.zip`;
  return {
    blob: new Blob([zipBytes], { type: "application/zip" }),
    filename,
  };
}

export function triggerZipDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
