export type CookieChoice = "accepted" | "declined";

const storageKey = "plainflow-cookie-choice";
const changeEvent = "plainflow-cookie-choice-change";

/** The visitor's saved choice, or null when they have not chosen yet. */
export function readCookieChoice(): CookieChoice | null {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === "accepted" || saved === "declined" ? saved : null;
  } catch {
    // Storage is blocked in some private windows. No choice means no analytics.
    return null;
  }
}

/** Saves the choice, or clears it with null so the notice opens again. */
export function saveCookieChoice(choice: CookieChoice | null) {
  try {
    if (choice) window.localStorage.setItem(storageKey, choice);
    else window.localStorage.removeItem(storageKey);
  } catch {
    // Nothing to do: the notice simply shows again on the next page
  }
  window.dispatchEvent(new Event(changeEvent));
}

/** Calls the listener whenever the choice changes, here or in another tab. */
export function watchCookieChoice(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}
