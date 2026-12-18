// GA ładuje się dopiero po zgodzie z banera (localStorage "cookie-consent": "granted" | "denied").
// Do GA trafiają też kliknięcia w telefon, e-mail i trasę dojazdu (phone_click oznacz w GA jako kluczowe).
export default defineNuxtPlugin(() => {
  const consent = useScriptTriggerConsent({
    consent: localStorage.getItem("cookie-consent") === "granted",
  });
  const { proxy } = useScriptGoogleAnalytics({ scriptOptions: { trigger: consent } });

  document.addEventListener("click", (event) => {
    const href = (event.target as HTMLElement).closest("a")?.getAttribute("href") ?? "";
    const name = href.startsWith("tel:")
      ? "phone_click"
      : href.startsWith("mailto:")
        ? "email_click"
        : href.includes("google.com/maps/dir")
          ? "directions_click"
          : null;
    if (name) proxy.gtag("event", name, { link_url: href, page_path: location.pathname });
  });

  return { provide: { cookieConsent: consent } };
});
