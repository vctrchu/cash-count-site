import Image from "next/image";
import Link from "next/link";
import { APP_STORE_URL, CONTACT_URL, SITE_HOST } from "@/lib/links";

const navLink =
  "text-[13px] leading-5 text-ink-2 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function SiteHeader() {
  return (
    <header className="border-b border-edge-subtle">
      <div className="mx-auto flex h-14 w-full items-center justify-between px-[max(24px,calc((100%-1120px)/2))] desktop:h-16">
        <Link href="/" className="flex items-center gap-2 desktop:gap-3">
          <Image
            src="/nota-icon.png"
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-[7px]"
          />
          <span className="text-[15px] font-medium leading-6 tracking-normal text-ink desktop:text-[14px] desktop:leading-5 desktop:tracking-[-0.02em]">
            Nota
          </span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-8">
          <div className="hidden items-center gap-8 desktop:flex">
            <Link href="/#features" className={navLink}>
              Features
            </Link>
            <Link href="/privacy" className={navLink}>
              Privacy
            </Link>
            <Link href="/#pricing" className={navLink}>
              Pricing
            </Link>
          </div>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center rounded-full border border-edge px-3.5 text-[13px] font-medium leading-5 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            App Store
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-edge-subtle">
      <div className="mx-auto flex w-full flex-col gap-4 px-[max(24px,calc((100%-1120px)/2))] pt-6 pb-10 desktop:h-24 desktop:flex-row desktop:items-center desktop:justify-between desktop:py-0">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/nota-icon.png"
            alt=""
            width={20}
            height={20}
            className="size-5 rounded-[5px]"
          />
          <span className="text-[13px] font-medium leading-5 text-ink">Nota</span>
        </Link>
        <div className="flex flex-col gap-2 text-[13px] leading-5 desktop:flex-row desktop:items-center desktop:gap-6">
          <div className="flex items-center gap-6">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              App Store
            </a>
            <span className="text-ink-2">{SITE_HOST}</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-ink-2 hover:text-ink desktop:sr-only">
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-ink-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Terms
            </Link>
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
