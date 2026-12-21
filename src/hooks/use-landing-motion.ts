import { useEffect, useRef } from "react";

const targets = "section h2, .landing-card-enter, #galerie article, #programme article, #fonctionnement li, #impact dl > div, .landing-program-photo, .landing-impact-photo";

export function useLandingMotion() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pending = new Set<HTMLElement>();
    const seen = new WeakSet<HTMLElement>();
    const reveal = (element: HTMLElement) => {
      element.removeAttribute("data-motion-pending");
      pending.delete(element);
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target as HTMLElement);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    const register = () => {
      if (preference.matches) return;
      root.querySelectorAll<HTMLElement>(targets).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        const rect = element.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 32) return;
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
        const index = Math.max(0, siblings.indexOf(element));
        element.style.setProperty("--motion-delay", Math.min(index * 45, 180) + "ms");
        element.setAttribute("data-motion-pending", "");
        pending.add(element);
        observer.observe(element);
      });
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const element of Array.from(pending)) {
        if (element.contains(event.target)) reveal(element);
      }
    };
    const onPreference = () => {
      if (preference.matches) {
        for (const element of Array.from(pending)) reveal(element);
      } else register();
    };
    let frame = 0;
    const changes = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(register);
    });
    register();
    changes.observe(root, { childList: true, subtree: true });
    root.addEventListener("focusin", onFocus);
    preference.addEventListener("change", onPreference);
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      observer.disconnect();
      for (const element of pending) element.removeAttribute("data-motion-pending");
      root.removeEventListener("focusin", onFocus);
      preference.removeEventListener("change", onPreference);
    };
  }, []);

  return ref;
}

