import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { useActiveSection } from "../../hooks/useActiveSection";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";
import { buttonClasses } from "../ui/Button";
import { SITE } from "../../data/site";
import { cn } from "../../utils/cn";

const NAV_ITEMS = [
  { id: "calculator", label: "Calculator" },
  { id: "insights", label: "Insights" },
  { id: "schedule", label: "Schedule" },
  { id: "about", label: "About" },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(NAV_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-line/80 bg-canvas/80 shadow-[0_1px_0_hsl(var(--line)/0.4)]"
          : "border-transparent bg-canvas/55",
      )}
    >
      <a
        href="#calculator"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-ink"
      >
        Skip to calculator
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="EMI Studio — back to top"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 480, damping: 36 }
                    }
                    className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View source on GitHub"
            title="View source on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-line hover:bg-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Github className="h-[17px] w-[17px]" aria-hidden="true" />
          </a>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a
            href="#calculator"
            className={cn(buttonClasses("secondary", "sm"), "group ml-1")}
          >
            Start planning
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.96]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-[1180px] px-5 py-4 sm:px-6">
              <ul className="space-y-0.5">
                {NAV_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "true" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-3 text-[14px] font-medium transition-colors",
                          active
                            ? "bg-elevated text-ink"
                            : "text-muted hover:bg-elevated hover:text-ink",
                        )}
                      >
                        {item.label}
                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-4">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={cn(buttonClasses("secondary", "md"), "flex-1")}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href="#calculator"
                  onClick={() => setMenuOpen(false)}
                  className={cn(buttonClasses("primary", "md"), "flex-1")}
                >
                  Start planning
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
