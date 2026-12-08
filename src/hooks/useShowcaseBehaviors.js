import { useEffect, useRef } from "react";

/**
 * Page-level interactions carried over from the original single-file build:
 * sticky nav + scroll progress, mobile menu, smooth in-page scrolling,
 * scrollspy, reveal-on-scroll, image lightbox, click-to-play videos and
 * gallery arrows. `onViewChange(name)` is called for [data-view] links.
 */
export default function useShowcaseBehaviors(onViewChange) {
  const viewChangeRef = useRef(onViewChange);
  viewChangeRef.current = onViewChange;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const observers = [];
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const on = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { ...opts, signal });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- View switching ---------- */
    $$("[data-view]").forEach((a) => {
      on(a, "click", (e) => {
        e.preventDefault();
        viewChangeRef.current(a.getAttribute("data-view"));
      });
    });

    /* ---------- Sticky nav state + scroll progress ---------- */
    const navs = $$(".site-nav");
    const progressBar = document.querySelector(".scroll-progress");
    function onScroll() {
      navs.forEach((nav) => nav.classList.toggle("is-scrolled", window.scrollY > 12));
      if (progressBar) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        progressBar.style.width = pct + "%";
      }
    }
    on(window, "scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile nav toggle (paired per view) ---------- */
    $$(".nav-toggle").forEach((toggle) => {
      const scope = toggle.closest(".app-view") || document;
      const sheet = scope.querySelector(".mobile-sheet");
      if (!sheet) return;
      on(toggle, "click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        sheet.classList.toggle("is-open", !open);
        document.body.style.overflow = !open ? "hidden" : "";
      });
      $$("a", sheet).forEach((a) => {
        on(a, "click", () => {
          toggle.setAttribute("aria-expanded", "false");
          sheet.classList.remove("is-open");
          document.body.style.overflow = "";
        });
      });
    });

    /* ---------- Smooth scroll for in-page links ---------- */
    $$('a[href^="#"]').forEach((a) => {
      on(a, "click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", id);
      });
    });

    /* ---------- Scrollspy: nav links + rail dots ---------- */
    const sections = $$("main > section[id]");
    const navLinks = $$(".nav-links a, .mobile-sheet a");
    const railButtons = $$(".rail button");

    function setActive(id) {
      navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + id));
      railButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
    }

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
      );
      sections.forEach((s) => spy.observe(s));
      observers.push(spy);
    }

    railButtons.forEach((b) => {
      on(b, "click", () => {
        const target = document.getElementById(b.dataset.target);
        if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    });

    /* ---------- Reveal on scroll ---------- */
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window && revealEls.length && !reduceMotion) {
      const ro = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      revealEls.forEach((el) => ro.observe(el));
      observers.push(ro);
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---------- Lightbox for images ---------- */
    const lightbox = document.querySelector(".lightbox");
    const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
    const lightboxCaption = lightbox ? lightbox.querySelector(".lightbox-caption") : null;
    let lastFocused = null;

    function openLightbox(src, alt, caption) {
      if (!lightbox) return;
      lastFocused = document.activeElement;
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      if (lightboxCaption) lightboxCaption.textContent = caption || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close").focus();
    }
    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      lightboxImg.removeAttribute("src");
      if (lastFocused) lastFocused.focus();
    }
    $$("[data-lightbox]").forEach((trigger) => {
      on(trigger, "click", () => {
        const img = trigger.querySelector("img");
        if (!img) return;
        openLightbox(img.currentSrc || img.src, img.alt, trigger.dataset.caption || img.alt);
      });
    });
    if (lightbox) {
      on(lightbox.querySelector(".lightbox-close"), "click", closeLightbox);
      on(lightbox, "click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      on(document, "keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
      });
    }

    /* ---------- Video: click-poster-to-play ---------- */
    $$(".video-frame").forEach((wrap) => {
      const video = wrap.querySelector("video");
      const badge = wrap.querySelector(".play-badge");
      if (!video) return;
      function activate() {
        wrap.classList.add("is-playing");
        if (video.paused) video.play().catch(() => {});
      }
      if (badge) {
        on(badge, "click", activate);
        on(badge, "keydown", (e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
            e.preventDefault();
            activate();
          }
        });
      }
      on(video, "play", () => wrap.classList.add("is-playing"));
      on(video, "pause", () => wrap.classList.remove("is-playing"));
    });

    /* ---------- Gallery scroll controls ---------- */
    $$(".gallery").forEach((gallery) => {
      const track = gallery.querySelector(".gallery-track");
      const prev = gallery.querySelector('[data-dir="prev"]');
      const next = gallery.querySelector('[data-dir="next"]');
      if (!track) return;
      function step(dir) {
        const card = track.querySelector(".gallery-item");
        const amount = card ? card.getBoundingClientRect().width + 22 : 300;
        track.scrollBy({ left: dir * amount, behavior: reduceMotion ? "auto" : "smooth" });
      }
      if (prev) on(prev, "click", () => step(-1));
      if (next) on(next, "click", () => step(1));
    });

    return () => {
      controller.abort();
      observers.forEach((o) => o.disconnect());
    };
  }, []);
}
