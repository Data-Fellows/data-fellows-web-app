import PublicLogo from "@/components/custom/public-logo";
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

  const current = (path: string) =>
    pathname === path ||
    (path !== "/" && pathname.startsWith(path + "/")) ||
    (path === "/impact" && pathname === "/impact-report") ||
    (path === "/about" &&
      ["/people", "/approach", "/careers"].includes(pathname)) ||
    (path === "/studio" && ["/book", "/services"].includes(pathname));

  const getNavLinkClass = (path: string) => {
    const isActive = current(path);
    return [
      "text-sm font-medium transition-colors duration-200 ease-in-out",
      isActive
        ? "text-foreground"
        : "text-muted-foreground hover:text-foreground",
    ].join(" ");
  };

  return (
    <>
      <header className="df-header fixed inset-x-0 top-0 z-50 border-b">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between h-[84px] px-5 sm:px-6">
          <div className="flex items-center gap-10">
            <PublicLogo />

            <div className="hidden xl:flex items-center gap-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    current(href)
                      ? pathname === href
                        ? "page"
                        : "location"
                      : undefined
                  }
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

          <div className="hidden xl:flex items-center gap-6 pr-14">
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
              className="py-3 text-sm font-semibold text-brand-blue hover:underline underline-offset-4"
            >
              Join the community
            </Link>
            <Link
              href="/book"
              onClick={() =>
                trackEvent("cta_click", {
                  label: "Book a Session",
                  location: "header",
                })
              }
              className="flex items-center gap-2 border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-white"
            >
              Book a session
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
        className="ml-auto mr-0 mt-0 h-dvh max-h-none max-w-none w-full sm:w-80 overflow-y-auto bg-navy-deep text-white backdrop:bg-black/40"
      >
        <div className="flex h-[84px] items-center justify-between px-5 sm:px-6">
          <PublicLogo onClick={close} />
          <button
            className="p-2"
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
                aria-current={
                  current(href)
                    ? pathname === href
                      ? "page"
                      : "location"
                    : undefined
                }
                onClick={() => {
                  trackEvent("nav_click", { label, destination: href });
                  close();
                }}
                className={`px-2 py-3.5 text-left text-lg font-medium ${
                  current(href)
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
              Book a session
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
              Join the community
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
