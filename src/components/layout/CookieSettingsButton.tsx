"use client";

import { cookieNoticeContent } from "@/data/cookies";
import { saveCookieChoice } from "@/lib/cookieConsent";

/**
 * Opens the cookie notice again, so visitors can change their choice.
 * Sits in the footer's Company column and looks like the links above it.
 */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => saveCookieChoice(null)}
      className="block cursor-pointer py-1.75 text-base text-body transition-colors hover:text-brand lg:mt-3 lg:py-0"
    >
      {cookieNoticeContent.settingsLabel}
    </button>
  );
}
