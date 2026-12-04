export const PRIVACY_CONTACT = "contact@yunjuetech.com";
export type PrivacyRequest = "access" | "correct" | "pause" | "export" | "delete" | "unsubscribe";
export function privacyRequestUrl(request: PrivacyRequest) {
  return `mailto:${PRIVACY_CONTACT}?subject=${encodeURIComponent(`Phinlo privacy request: ${request}`)}`;
}