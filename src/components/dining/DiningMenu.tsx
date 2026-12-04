"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { DIETARY, type Dietary, type MenuCategory } from "@/lib/menu";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type CategoryId = MenuCategory["id"];

function DietaryTags({ tags }: { tags?: Dietary[] }) {
  if (!tags?.length) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Dietary information">
      {tags.map((t) => (
        <li key={t} className="border border-charcoal/25 px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.12em]">
          <span aria-hidden>{t}</span>
          <span className="sr-only">{DIETARY[t]}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Restaurant menu presented as accessible tabs (Breakfast · Lunch · Dinner ·
 * Drinks). Supports arrow-key navigation and deep links such as /dining#drinks.
 */
export function DiningMenu({ menu, initial = "dinner" }: { menu: MenuCategory[]; initial?: CategoryId }) {
  const [active, setActive] = useState<CategoryId>(initial);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const category = menu.find((c) => c.id === active) ?? menu[0];

  // Sync with the URL hash (deep links from the rooftop bar, back/forward).
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (menu.some((c) => c.id === id)) {
        setActive(id as CategoryId);
        document.getElementById("menu")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [menu]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-menu-row]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.035, ease: "expo.out" },
        );
        gsap.fromTo("[data-menu-intro]", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" });
      });
      return () => mm.revert();
    },
    { dependencies: [active], scope: panel },
  );

  const select = (id: CategoryId, focus = false) => {
    setActive(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
    if (focus) tabs.current[id]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const i = menu.findIndex((c) => c.id === active);
    const moves: Record<string, number> = {
      ArrowRight: (i + 1) % menu.length,
      ArrowLeft: (i - 1 + menu.length) % menu.length,
      Home: 0,
      End: menu.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(menu[moves[event.key]].id, true);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menus"
        onKeyDown={onKeyDown}
        className="flex justify-between gap-4 overflow-x-auto border-b border-charcoal/15 sm:justify-start sm:gap-12"
      >
        {menu.map((c) => {
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[c.id] = el;
              }}
              id={`tab-${c.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="menu-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(c.id)}
              className={cn(
                "group relative shrink-0 pt-2 pb-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-none transition-colors duration-500",
                selected ? "text-charcoal italic" : "text-charcoal/65 hover:text-charcoal",
              )}
            >
              {c.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 -bottom-px h-px origin-left bg-charcoal transition-transform duration-700 ease-silk",
                  selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
                )}
              />
            </button>
          );
        })}
      </div>

      <div
        ref={panel}
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${category.id}`}
        tabIndex={0}
        className="pt-10 outline-none md:pt-14"
      >
        <div data-menu-intro className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
          <p className="max-w-lg text-lead text-charcoal/85">{category.intro}</p>
          <p className="eyebrow text-charcoal/75">{category.hours}</p>
        </div>

        <div className="mt-12 grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-14 md:grid-cols-2">
          {category.sections.map((section) => (
            <section key={section.title} aria-labelledby={`${category.id}-${section.title}`}>
              <h3
                id={`${category.id}-${section.title}`}
                data-menu-row
                className="eyebrow border-b border-charcoal/15 pb-3 text-charcoal/80"
              >
                {section.title}
              </h3>
              <ul>
                {section.items.map((item) => (
                  <li key={item.name} data-menu-row className="border-b border-charcoal/10 py-5">
                    <div className="flex items-baseline gap-3">
                      <h4 className="font-display text-[1.5rem] leading-tight md:text-[1.625rem]">{item.name}</h4>
                      <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-charcoal/30" />
                      <p className="shrink-0 tabular-nums">
                        €{item.price}
                        {item.unit ? <span className="text-small text-charcoal/75"> / {item.unit}</span> : null}
                      </p>
                    </div>
                    <p className="mt-1.5 max-w-[30rem] text-small text-charcoal/80">{item.description}</p>
                    <DietaryTags tags={item.dietary} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-charcoal/15 pt-6 md:flex-row md:items-start md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-note text-charcoal/80" aria-label="Dietary key">
          {(Object.keys(DIETARY) as Dietary[]).map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span aria-hidden className="border border-charcoal/25 px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.12em]">
                {k}
              </span>
              {DIETARY[k]}
            </li>
          ))}
        </ul>
        <p className="max-w-sm text-note text-charcoal/75 md:text-right">
          Illustrative menu and prices in euros, VAT included. Please tell us about any allergies.
        </p>
      </div>
    </div>
  );
}
