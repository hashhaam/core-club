"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type KeyboardEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { SocialIcon } from "@/components/layout/social-icon";
import { Button } from "@/components/ui/button";
import { OutlineIcon } from "@/components/ui/outline-icon";
import { location } from "@/content/location";
import { site } from "@/content/site";

const STATE_CLASSES = {
  top: "bg-transparent border-transparent",
  scrolled: "bg-[rgba(11,11,13,0.72)] border-hairline backdrop-blur-[16px]",
} as const;

const MENU_EASE = [0.16, 1, 0.3, 1] as const;
const LINK_VARIANTS = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};
const instagram = site.social.find(({ platform, verified }) => platform === "Instagram" && verified);
const whatsapp = location.verified && location.whatsapp
  ? `https://wa.me/${location.whatsapp.replace(/\D/g, "")}`
  : null;

function MobileMenu({
  onDismiss,
  pathname,
  trigger,
}: {
  onDismiss: () => void;
  pathname: string;
  trigger: RefObject<HTMLButtonElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;

    const button = trigger.current;
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktopChange = () => {
      if (desktop.matches) onDismiss();
    };

    panel.showModal();
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    desktop.addEventListener("change", onDesktopChange);

    return () => {
      desktop.removeEventListener("change", onDesktopChange);
      panel.close();
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      if (button?.getClientRects().length) button.focus({ preventScroll: true });
    };
  }, [onDismiss, trigger]);

  function trapTab(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;

    const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    const first = controls[0];
    const last = controls[controls.length - 1];
    const edge = event.shiftKey ? first : last;
    if (document.activeElement === edge) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }

  return (
    <motion.dialog
      id="primary-menu"
      ref={dialog}
      aria-label="Site menu"
      aria-modal="true"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: MENU_EASE }}
      className="fixed inset-0 m-0 max-h-none w-full max-w-none overflow-hidden bg-core-black text-core-white backdrop:bg-transparent"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onKeyDown={trapTab}
      onClickCapture={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) onDismiss();
      }}
    >
      <div className="flex h-dvh min-w-0 flex-col">
        <div className="shrink-0 border-b border-hairline-strong pt-[max(0.75rem,env(safe-area-inset-top))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-3 pl-[max(1.25rem,env(safe-area-inset-left))]">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
            <Link href="/" aria-label="Core Club home" className="min-w-0">
              <Image
                src="/logo/header-lockup.png"
                alt="Core Club"
                width={887}
                height={336}
                className="h-10 w-auto max-w-full object-contain object-left"
                unoptimized
              />
            </Link>
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-cc-sm border border-hairline-strong text-titanium transition-colors hover:border-titanium hover:text-core-white"
              onClick={onDismiss}
            >
              <OutlineIcon name="close" className="size-5" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))]">
          <div className="mx-auto max-w-lg pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <motion.ul
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
              className="divide-y divide-hairline border-b border-hairline-strong"
            >
              {site.nav.map((link) => (
                <motion.li
                  key={link.href}
                  variants={reducedMotion ? undefined : LINK_VARIANTS}
                  transition={{ duration: 0.25, ease: MENU_EASE }}
                >
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="t-h3 flex min-h-14 min-w-0 items-center justify-between gap-3 py-3 text-[clamp(1.625rem,6vw,2.375rem)]! text-core-white transition-colors hover:text-gold-lift aria-[current=page]:text-gold-lift"
                  >
                    <span className="min-w-0 wrap-anywhere">{link.label}</span>
                    <OutlineIcon name="arrow-right" className="size-[18px] shrink-0 text-titanium" />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <Button variant="primary" href="/pre-register" className="mt-6 min-h-12 w-full">
              {site.membershipCtaLabel}
            </Button>

            <div className="mt-3 flex flex-wrap gap-2">
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-small inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-cc-sm border border-hairline px-2 text-titanium transition-colors hover:border-titanium hover:text-core-white"
                >
                  <SocialIcon platform="WhatsApp" />
                  WhatsApp
                </a>
              )}
              {instagram && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-small inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-cc-sm border border-hairline px-2 text-titanium transition-colors hover:border-titanium hover:text-core-white"
                >
                  <SocialIcon platform="Instagram" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    let frame: number | null = null;
    const updateScroll = () => {
      frame = null;
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateScroll);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label="Primary">
      <div
        className={[
          "fixed inset-x-0 top-0 z-[var(--z-nav)] h-16 border-b transition-[background-color,backdrop-filter,border-color] duration-[var(--cc-dur)] ease-[var(--ease-cc)] lg:h-[76px]",
          STATE_CLASSES[scrolled ? "scrolled" : "top"],
        ].join(" ")}
      >
        <div className="container-cc flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Core Club home"
            className="shrink-0 lg:flex-1"
          >
            <Image
              src="/logo/header-lockup.png"
              alt="Core Club"
              width={887}
              height={336}
              className="h-10 w-auto lg:h-11"
              loading="eager"
              unoptimized
            />
          </Link>
          <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
            {site.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="t-button relative inline-block text-titanium transition-colors duration-[var(--cc-dur-fast)] hover:text-core-white focus-visible:text-core-white after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-red-lift after:opacity-0 after:content-[''] after:transition-opacity after:duration-[var(--cc-dur-fast)] hover:after:opacity-100 focus-visible:after:opacity-100 motion-reduce:after:transition-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-end gap-3 lg:flex-1">
            <div className="lg:hidden">
              <Button
                variant="ghost"
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? "primary-menu" : undefined}
                className="h-11 w-11 p-0!"
                onClick={(event) => {
                  menuTrigger.current = event.currentTarget;
                  setMenuOpen(true);
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5h14M3 10h14M3 15h14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </Button>
            </div>
            <Button
              variant="primary"
              href="/pre-register"
              className="hidden! shrink-0 px-4! lg:inline-flex! xl:px-[30px]!"
            >
              {site.membershipCtaLabel}
            </Button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            key="mobile-menu"
            onDismiss={closeMenu}
            pathname={pathname}
            trigger={menuTrigger}
          />
        )}
      </AnimatePresence>
    </nav>
  );
}
