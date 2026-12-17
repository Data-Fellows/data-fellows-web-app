import { site } from "@/constants/site";
import PublicLogo from "./public-logo";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiYoutube,
} from "react-icons/fi";

const columns = [
  {
    title: "Community",
    links: [
      ["Join Data Fellows", "/community"],
      ["Programs", "/activities"],
      ["Projects", "/work"],
      ["Insights", "/resources"],
      ["Impact", "/impact"],
      ["Impact report", "/impact-report"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["People", "/people"],
      ["Our approach", "/approach"],
      ["Partners", "/partners"],
      ["Careers", "/careers"],
    ],
  },
  {
    title: "Work with us",
    links: [
      ["Studio", "/studio"],
      ["Technology", "/services"],
      ["Book a session", "/book"],
      ["Contact", "/contact"],
    ],
  },
];
const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/the-data-fellow/",
    icon: FiLinkedin,
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/DatafellowsInfo",
    icon: FiTwitter,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@DataFellows?si=1eB-Usup0ijd1rxM",
    icon: FiYoutube,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/data.fellows/",
    icon: FiInstagram,
  },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 lg:flex-row lg:items-start lg:justify-between lg:px-0">
        <div className="space-y-4 md:max-w-sm">
          <PublicLogo />
          <div className="flex items-center gap-3 text-foreground">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center border border-border text-sm transition hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Icon />
              </Link>
            ))}
          </div>

          <a
            className="block text-sm text-brand-blue"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
        </div>

        <div className="grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {columns.map(({ title, links }, i) => (
            <div key={title}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-brand-blue">
                {title}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {links.map(([text, href]) => (
                  <li key={href}>
                    <Link
                      className="hover:underline underline-offset-4"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
              {i === 0 && (
                <a
                  className="mt-4 inline-flex items-center gap-1 text-sm text-brand-blue"
                  href={site.communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Community links <FiArrowUpRight />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1104px] flex-col text-center items-center gap-3 px-4 py-6 font-mono text-xs uppercase tracking-wide text-muted-foreground lg:flex-row lg:justify-between xl:px-0">
          <span>&copy; {year} Data Fellows Inc. All rights reserved.</span>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link href="/terms" className="transition hover:text-foreground">
              Website Terms
            </Link>
            <Link href="/privacy" className="transition hover:text-foreground">
              Privacy Notice
            </Link>
            <span className="text-foreground">Built by Data Fellows Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
