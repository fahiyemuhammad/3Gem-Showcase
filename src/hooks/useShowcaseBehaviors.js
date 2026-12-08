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

    /* ---------- Reveal on scroll (replays in both directions) ---------- */
    // Shown once 15% of an element is on screen; reset only after it has left the
    // viewport completely, so nothing visibly pops out. `.is-above` records that it
    // left through the top, so on the way back up it settles in from above.
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window && revealEls.length && !reduceMotion) {
      const ro = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            if (!entry.isIntersecting) {
              el.classList.remove("is-visible");
              el.classList.toggle("is-above", entry.boundingClientRect.bottom <= 0);
            } else if (entry.intersectionRatio >= 0.15 || entry.intersectionRect.height >= window.innerHeight * 0.5) {
              el.classList.add("is-visible");
            }
          });
        },
        { threshold: [0, 0.15, 0.3, 0.5] },
      );
      revealEls.forEach((el) => ro.observe(el));
      observers.push(ro);
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---------- Scroll-linked motion (scrubbed to the scroll position) ---------- */
    let rafId = 0;
    if (!reduceMotion) {
      const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);

      const heroes = $$(".hero").map((hero) => ({
        hero,
        wrap: hero.querySelector(".wrap"),
        field: hero.querySelector(".hero-field"),
        grid: hero.querySelector(".hero-grid"),
      }));
      // Large hero screenshots tilt up into place; other media settle in scale.
      const tilted = $$(".showcase-solo .frame, .overview-video > .frame");
      const scaled = $$(".showcase-duo .frame, .split-media .frame");
      [...heroes.flatMap((h) => [h.wrap, h.field, h.grid]), ...tilted, ...scaled]
        .filter(Boolean)
        .forEach((el) => el.classList.add("js-scrub"));

      // How far an element has travelled up from the bottom edge (0 → 1).
      const entry = (r, vh, span) => easeOut(clamp((vh - r.top) / (vh * span)));

      const update = () => {
        rafId = 0;
        const vh = window.innerHeight;

        heroes.forEach(({ hero, wrap, field, grid }) => {
          const r = hero.getBoundingClientRect();
          if (!r.height || r.bottom < -50) return; // hidden view, or scrolled well past
          const p = clamp(-r.top / r.height);
          if (wrap) {
            wrap.style.translate = `0 ${(p * r.height * 0.3).toFixed(1)}px`;
            wrap.style.opacity = clamp(1 - p * 1.35).toFixed(3);
          }
          if (field) {
            field.style.translate = `0 ${(p * r.height * 0.14).toFixed(1)}px`;
            field.style.scale = (1 + p * 0.12).toFixed(4);
          }
          if (grid) grid.style.translate = `0 ${(p * r.height * 0.06).toFixed(1)}px`;
        });

        tilted.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.height || r.bottom < 0 || r.top > vh) return;
          const p = entry(r, vh, 0.85);
          el.style.rotate = `x ${((1 - p) * 14).toFixed(2)}deg`;
          el.style.scale = (0.92 + p * 0.08).toFixed(4);
        });

        scaled.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.height || r.bottom < 0 || r.top > vh) return;
          el.style.scale = (0.94 + entry(r, vh, 0.75) * 0.06).toFixed(4);
        });
      };
      const requestUpdate = () => {
        if (!rafId) rafId = requestAnimationFrame(update);
      };
      on(window, "scroll", requestUpdate, { passive: true });
      on(window, "resize", requestUpdate);
      // View switches change which elements are laid out; re-measure after them.
      $$("[data-view]").forEach((a) => on(a, "click", () => setTimeout(requestUpdate, 50)));
      update();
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
      if (rafId) cancelAnimationFrame(rafId);
      observers.forEach((o) => o.disconnect());
    };
  }, []);
}
