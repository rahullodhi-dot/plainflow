"use client";

import { cookieNoticeContent } from "@/data/cookies";
import { saveCookieChoice } from "@/lib/cookieConsent";

/** Footer button that opens the cookie notice again, so visitors can change their choice. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => saveCookieChoice(null)}
      className="min-h-6 cursor-pointer underline-offset-4 hover:text-brand hover:underline"
    >
      {cookieNoticeContent.settingsLabel}
    </button>
  );
}
