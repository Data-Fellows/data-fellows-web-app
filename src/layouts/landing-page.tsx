import { Footer } from "@/components";
import { site } from "@/constants/site";
import { trackEvent } from "@/lib/analytics/track";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { ReactNode, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/activities", label: "Programs" },
  { href: "/work", label: "Projects" },
  { href: "/studio", label: "Studio" },
  { href: "/impact", label: "Impact" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Insights" },
];

function Navbar() {
  const { pathname } = useRouter();
  const trigger = React.useRef<HTMLButtonElement>(null);
  const drawer = React.useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    drawer.current?.showModal();
    setIsOpen(true);
  };
  const close = () => drawer.current?.close();

  const getNavLinkClass = (path: string) => {
    const isActive = pathname === path;
    return [
      "text-sm font-medium transition-colors duration-200 ease-in-out",
      isActive
        ? "text-foreground"
        : "text-muted-foreground hover:text-foreground",
    ].join(" ");
  };

  return (
    <>
      {/* `backdrop-blur-sm` on this header creates a CSS containing block for
        `position: fixed` descendants (filter/backdrop-filter do this, same
        as transform), which would collapse the mobile drawer's `h-full`
        down to the header's own height instead of the viewport's -- so the
        backdrop overlay and drawer below render as siblings of <header>,
        not inside it. */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              aria-label="Go to home"
              className="flex items-center"
            >
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                Data Fellows
              </span>
            </Link>

            <div className="hidden xl:flex items-center gap-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() =>
                    trackEvent("nav_click", { label, destination: href })
                  }
                  className={getNavLinkClass(href)}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-3">
            <Link
              href={site.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_click", {
                  label: "Join the Community",
                  location: "header",
                })
              }
              className="flex items-center gap-2 border border-brand-blue-fill bg-brand-blue-fill px-4 py-2.5 text-sm font-semibold text-brand-blue-foreground transition hover:bg-brand-blue-fill/90"
            >
              Join the Community
            </Link>
            <Link
              href="/book"
              onClick={() =>
                trackEvent("cta_click", {
                  label: "Book a Session",
                  location: "header",
                })
              }
              className="flex items-center gap-2 border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-foreground/50"
            >
              Book a Session
            </Link>
          </div>

          <div className="xl:hidden">
            <button
              ref={trigger}
              onClick={open}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="p-2"
            >
              <FiMenu className="h-6 w-6 text-foreground" />
            </button>
          </div>
        </nav>
      </header>

      <dialog
        id="mobile-navigation"
        ref={drawer}
        aria-label="Mobile navigation"
        onClose={() => {
          setIsOpen(false);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.clientX < event.currentTarget.getBoundingClientRect().left)
            close();
        }}
        className="ml-auto mr-0 mt-0 h-dvh max-h-none w-80 overflow-y-auto bg-navy-deep text-white backdrop:bg-black/40"
      >
        <div className="flex justify-end p-6">
          <button
            onClick={close}
            aria-label="Close menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <FiX className="h-6 w-6 text-white" />
          </button>
        </div>
        <div className="flex flex-col gap-6 px-6 pb-10">
          <div className="flex flex-1 flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => {
                  trackEvent("nav_click", { label, destination: href });
                  close();
                }}
                className={`px-2 py-3.5 text-left text-lg font-medium ${
                  pathname === href
                    ? "bg-brand-blue-fill text-brand-blue-foreground"
                    : "text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            <Link
              href="/book"
              onClick={() => {
                trackEvent("cta_click", {
                  label: "Book a Session",
                  location: "header_mobile",
                });
                close();
              }}
              className="flex w-full items-center justify-center border border-white/40 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wide text-white"
            >
              Book a Session
            </Link>
            <Link
              href={site.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("cta_click", {
                  label: "Join the Community",
                  location: "header_mobile",
                });
                close();
              }}
              className="flex w-full items-center justify-center bg-brand-blue-fill px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wide text-brand-blue-foreground"
            >
              Join the Community
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

interface LandingPageLayoutProps {
  children: ReactNode;
}

const LandingPageLayout: React.FC<LandingPageLayoutProps> = ({ children }) => (
  <div className="public-site min-h-screen bg-background">
    <Navbar />
    <main className="w-full ">{children}</main>
    <Footer />
  </div>
);

export default LandingPageLayout;
