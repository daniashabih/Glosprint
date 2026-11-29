"use client";

export default function CookieSettingsButton() {
  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.openCookieConsent === "function") {
      window.openCookieConsent();
    }
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className="text-xs text-[#A1A1AA] hover:text-[#D4AF37] transition-colors underline underline-offset-4 cursor-pointer"
    >
      Cookie Preferences
    </button>
  );
}
