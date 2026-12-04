"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { gsap, ScrollTrigger, useGSAP, MOTION_OK, REDUCED_MOTION } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { fullNav, primaryNav } from "@/lib/content";
import { site } from "@/lib/site";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { Wordmark } from "@/components/ui/Wordmark";

const SCROLLED_AT = 40;

/**
 * Transparent over the hero; settles into a frosted ivory bar once the page
 * moves. Slides away while reading downward and returns on the first upward
 * scroll. Below 1024px the links move into a full-screen animated menu.
 */
export function Navbar() {
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const scrollLocked = useRef(false);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { scrollTo, stop, start } = useSmoothScroll();
  const pathname = usePathname();
  const menuId = useId();

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setScrolled(y > SCROLLED_AT);
          setHidden(self.direction === 1 && y > window.innerHeight * 0.6);
        },
        onRefresh: (self) => setScrolled(self.scroll() > SCROLLED_AT),
      });

      const mm = gsap.matchMedia();

      // Entrance — lands just after the hero headline begins to rise.
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-nav-item]",
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 1.4, stagger: 0.08, delay: 0.9, ease: "expo.out" },
        );
      });

      // Mobile menu timeline (instant when reduced motion is requested).
      mm.add({ motion: MOTION_OK, reduce: REDUCED_MOTION }, (ctx) => {
        const reduce = Boolean(ctx.conditions?.reduce);
        const d = (seconds: number) => (reduce ? 0 : seconds);
        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });

        tl.set(panel.current, { autoAlpha: 1 })
          .fromTo(
            panel.current,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: d(1) },
          )
          .fromTo(
            "[data-menu-link]",
            { yPercent: 110 },
            { yPercent: 0, duration: d(1.1), stagger: d(0.06), ease: "expo.out" },
            d(0.4),
          )
          .fromTo(
            "[data-menu-meta]",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: d(1), stagger: d(0.08), ease: "expo.out" },
            d(0.7),
          );

        menuTl.current = tl;
        return () => {
          menuTl.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: header },
  );

  const lockScroll = (lock: boolean) => {
    if (lock === scrollLocked.current) return;
    scrollLocked.current = lock;
    if (lock) stop();
    else start();
  };

  // Open / close side effects.
  useEffect(() => {
    const tl = menuTl.current;
    if (open) {
      lockScroll(true);
      tl?.timeScale(1).play();
      const first = panel.current?.querySelector<HTMLElement>("a[href]");
      const id = window.setTimeout(() => first?.focus({ preventScroll: true }), 350);
      return () => window.clearTimeout(id);
    }
    lockScroll(false);
    tl?.timeScale(1.6).reverse();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- lockScroll is stable in behaviour (ref-based)
  }, [open]);

  // Close the menu if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!open) return;
    if (event.key === "Escape") {
      setOpen(false);
      toggle.current?.focus();
      return;
    }
    if (event.key !== "Tab" || !header.current) return;

    // Keep focus inside the open menu.
    const focusables = Array.from(
      header.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    ).filter((el) => el.getClientRects().length > 0 && !el.closest("[inert]"));
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  // Releases the scroll lock synchronously so a follow-up scroll can run at once.
  const closeMenu = () => {
    setOpen(false);
    lockScroll(false);
  };

  // Same-page hash links glide once the menu has released scrolling; other
  // routes are left to next/link.
  const onMenuLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    const url = new URL(href, window.location.href);
    if (url.pathname === window.location.pathname && url.hash) {
      event.preventDefault();
      requestAnimationFrame(() => scrollTo(url.hash));
      window.history.replaceState(window.history.state, "", url.hash);
    }
  };

  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  const solid = scrolled && !open;

  return (
    <header
      ref={header}
      onKeyDown={onKeyDown}
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-[900ms] ease-silk",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
        solid ? "text-charcoal" : "on-dark text-ivory [text-shadow:0_1px_14px_rgb(37_40_34/0.35)]",
      )}
    >
      {/* Frosted bar, faded in once scrolled. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md transition-opacity duration-700 ease-silk",
          solid ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        className={cn(
          "container-x relative flex items-center justify-between transition-[height] duration-700 ease-silk",
          solid ? "h-[4.25rem] md:h-20" : "h-[var(--nav-height)]",
        )}
      >
        <Link
          href="/#top"
          data-nav-item
          data-anim
          onClick={() => open && closeMenu()}
          className="transition-colors duration-700"
          aria-label="Casa Sol — home"
        >
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-9" data-nav-item data-anim>
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="group relative py-2 text-ui font-medium tracking-[0.01em] transition-colors duration-700"
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute bottom-0.5 left-0 h-px w-full origin-right bg-current transition-transform duration-700 ease-silk group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100",
                      isActive(link.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5" data-nav-item data-anim>
          <div className="hidden md:block">
            <BookingTrigger tone={solid ? "dark" : "light"}>Book your stay</BookingTrigger>
          </div>
          {/* Compact reservation link on phones, where the full button won't fit. */}
          <BookingTrigger
            variant="plain"
            className="relative py-3 text-ui font-medium after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-current md:hidden"
          >
            Book
          </BookingTrigger>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
            className="group -mr-2 flex h-12 items-center gap-3 px-2 text-ui font-medium lg:hidden"
          >
            <span className="relative block h-4 overflow-hidden">
              <span
                className={cn(
                  "block transition-transform duration-700 ease-silk",
                  open && "-translate-y-1/2",
                )}
              >
                <span className="block h-4 leading-4">Menu</span>
                <span className="block h-4 leading-4">Close</span>
              </span>
            </span>
            <span aria-hidden className="relative block h-3 w-7">
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-700 ease-silk",
                  open ? "top-1.5 rotate-[20deg]" : "top-0.5",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-current transition-transform duration-700 ease-silk",
                  open ? "top-1.5 -rotate-[20deg]" : "top-2.5 translate-x-1.5 scale-x-75",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Full-screen menu (mobile & tablet) */}
      <div
        ref={panel}
        id={menuId}
        inert={!open}
        className="on-dark invisible fixed inset-0 -z-10 flex h-dvh flex-col bg-charcoal text-ivory lg:hidden"
      >
        <nav
          aria-label="Menu"
          className="container-x flex flex-1 flex-col justify-center pt-[var(--nav-height)]"
        >
          <ul className="space-y-1">
            {fullNav.map((link, i) => (
              <li key={link.href} className="line-mask">
                <Link
                  href={link.href}
                  onClick={(e) => onMenuLink(e, link.href)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  data-menu-link
                  className="group flex items-baseline gap-5 py-1"
                >
                  <span className="eyebrow w-6 text-ivory/70 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(2.75rem,9vw,4.5rem)] leading-[1.05] transition-[font-style,color] duration-500 group-hover:italic group-hover:text-stone group-focus-visible:italic">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-x flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div data-menu-meta className="text-small text-ivory/80">
            <p>{site.contact.address.slice(1).join(", ")}</p>
            <a href={`mailto:${site.contact.email}`} className="underline-offset-4 hover:underline">
              {site.contact.email}
            </a>
          </div>
          <div data-menu-meta>
            <BookingTrigger tone="light" onOpen={closeMenu} className="w-full sm:w-auto">
              Book your stay
            </BookingTrigger>
          </div>
        </div>
      </div>
    </header>
  );
}
