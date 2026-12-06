import Image from "next/image";
import { APP_STORE_URL } from "@/lib/links";

const SHOTS = {
  count: "/screenshots/01.png",
  history: "/screenshots/03.png",
  currencies: "/screenshots/06.png",
  export: "/screenshots/04.png",
} as const;

type Crop = "hero" | "count" | "history" | "currencies" | "export";

function Shot({
  src,
  alt,
  crop,
  priority = false,
}: {
  src: string;
  alt: string;
  crop: Crop;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1260}
      height={2736}
      priority={priority}
      sizes={crop === "hero" ? "360px" : "600px"}
      className={`shot shot-${crop}`}
    />
  );
}

function StoreCta({ className = "" }: { className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-[15px] font-medium leading-5 tracking-[-0.01em] text-on-accent hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      Download on the App Store
    </a>
  );
}

function Frame({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`mx-auto w-full max-w-[1088px] px-6 ${className}`}>
      {children}
    </section>
  );
}

const FACTS = [
  { value: "165+", label: "currencies" },
  { value: "4", label: "export formats" },
  { value: "0", label: "ads" },
];

const FEATURES: {
  crop: Crop;
  src: string;
  alt: string;
  label: string;
  title: string;
  body: string;
}[] = [
  {
    crop: "count",
    src: SHOTS.count,
    alt: "Denomination rows for 100, 50, and 20 with plus and minus buttons",
    label: "Count",
    title: "Tap to tally",
    body: "Tap per denomination and the total updates live in a big animated display.",
  },
  {
    crop: "history",
    src: SHOTS.history,
    alt: "A saved count expanded to its bill breakdown, with export, edit, and delete",
    label: "History",
    title: "Full count history",
    body: "Every saved count keeps its denomination breakdown, with search and a date filter.",
  },
  {
    crop: "currencies",
    src: SHOTS.currencies,
    alt: "Currency picker listing the dirham, afghani, and lek",
    label: "Currencies",
    title: "Any currency",
    body: "165+ currencies, five of them free. Toggle and reorder denominations to match your till.",
  },
  {
    crop: "export",
    src: SHOTS.export,
    alt: "Share sheet with save as image, send to message, and export as CSV",
    label: "Export",
    title: "Export and share",
    body: "Export as an image, text, CSV or JSON.",
  },
];

const PLANS = [
  { name: "Weekly", price: "CA$1.99", period: "per week" },
  { name: "Monthly", price: "$6.99", period: "per month" },
  { name: "Lifetime", price: "$14.99", period: "once" },
];

const labelClass =
  "text-[12px] font-medium uppercase leading-4 tracking-[0.08em]";

export default function Home() {
  return (
    <>
      <Frame className="pt-12 pb-8 desktop:pt-24 desktop:pb-14">
        <div className="flex max-w-[640px] flex-col items-start gap-4 desktop:mx-auto desktop:items-center desktop:gap-5 desktop:text-center">
          <p className={`${labelClass} text-accent`}>
            Cashiers, small business owners, tellers, event staff
          </p>
          <h1 className="text-[44px] font-medium leading-[46px] tracking-[-0.035em] text-ink desktop:text-[76px] desktop:leading-[80px]">
            Count cash faster.
          </h1>
          <p className="text-[18px] leading-7 tracking-[-0.01em] text-ink-2">
            The fastest way to count cash.
            <br />
            Tap, tally, done, in any currency.
          </p>
          <StoreCta className="mt-2 desktop:mt-3" />
        </div>
      </Frame>

      <Frame>
        <div className="flex flex-col items-center justify-end overflow-hidden rounded-[16px] border border-edge bg-raised pt-9 desktop:pt-14">
          <div className="relative h-[449px] w-[260px] overflow-hidden rounded-t-[40px] bg-sunken desktop:h-[621px] desktop:w-[360px] desktop:rounded-t-[61px]">
            <Shot
              src={SHOTS.count}
              alt="Nota counting screen showing a total of 800 Canadian dollars"
              crop="hero"
              priority
            />
          </div>
        </div>
      </Frame>

      <Frame className="mt-3 desktop:mt-4">
        <div className="flex overflow-hidden rounded-[16px] border border-edge bg-raised">
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={`flex min-w-0 flex-1 flex-col gap-0.5 px-3 py-4 desktop:gap-1 desktop:px-8 desktop:py-6 ${
                index > 0 ? "border-l border-edge-subtle" : ""
              }`}
            >
              <p className="font-mono text-[26px] font-medium leading-8 tracking-[-0.04em] text-ink desktop:text-[32px] desktop:leading-[38px]">
                {fact.value}
              </p>
              <p className="text-[12px] leading-4 text-ink-2 desktop:text-[13px] desktop:leading-5">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </Frame>

      <Frame id="features" className="pt-[72px] desktop:pt-24">
        <h2 className="mb-8 text-[26px] font-medium leading-8 tracking-[-0.03em] text-ink desktop:mb-12 desktop:text-[32px] desktop:leading-[38px]">
          Tap, tally, done.
        </h2>
        <div className="grid grid-cols-1 gap-3 desktop:grid-cols-2 desktop:gap-4">
          {FEATURES.map((feature) => (
            <article
              key={feature.label}
              className="flex flex-col rounded-[16px] border border-edge bg-raised p-2.5 desktop:p-3"
            >
              <div className="relative h-[250px] overflow-hidden rounded-[8px] border border-edge-subtle bg-sunken desktop:h-[376px]">
                <Shot src={feature.src} alt={feature.alt} crop={feature.crop} />
              </div>
              <div className="flex flex-col gap-1.5 px-2 pt-4 pb-2 desktop:pt-5">
                <p className={`${labelClass} text-ink-3`}>{feature.label}</p>
                <h3 className="text-[17px] font-medium leading-6 tracking-[-0.01em] text-ink">
                  {feature.title}
                </h3>
                <p className="max-w-[300px] text-[15px] leading-6 text-ink-2 desktop:max-w-[440px]">
                  {feature.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Frame>

      <Frame className="pt-[72px] desktop:pt-24">
        <div className="flex flex-col items-start gap-3 rounded-[16px] border border-edge bg-raised px-6 py-8 desktop:mx-auto desktop:max-w-[640px] desktop:items-center desktop:px-12 desktop:py-14 desktop:text-center">
          <p className={`${labelClass} text-accent`}>100% private</p>
          <h2 className="text-[26px] font-medium leading-8 tracking-[-0.03em] text-ink desktop:text-[32px] desktop:leading-[38px]">
            No accounts, no cloud, no tracking.
          </h2>
          <p className="text-[15px] leading-6 text-ink-2 desktop:text-[18px] desktop:leading-7">
            Your money stays your business.
            <br className="desktop:hidden" />
            <span className="hidden desktop:inline"> </span>
            And no ads.
          </p>
        </div>
      </Frame>

      <Frame id="pricing" className="pt-[72px] desktop:pt-24">
        <div className="mb-7 flex flex-col gap-1.5 desktop:mx-auto desktop:mb-10 desktop:max-w-[640px] desktop:items-center desktop:gap-2 desktop:text-center">
          <h2 className="text-[26px] font-medium leading-8 tracking-[-0.03em] text-ink desktop:text-[32px] desktop:leading-[38px]">
            Nota Pro
          </h2>
          <p className="text-[15px] leading-6 text-ink-2 desktop:text-[18px] desktop:leading-7">
            Five currencies are free.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 desktop:grid-cols-3 desktop:gap-4">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className="flex flex-col gap-4 rounded-[16px] border border-edge bg-raised p-6 desktop:gap-5 desktop:p-7"
            >
              <p className={`${labelClass} text-ink-3`}>{plan.name}</p>
              <p className="flex items-baseline gap-2">
                <span className="font-mono text-[26px] font-medium leading-8 tracking-[-0.04em] text-ink desktop:text-[32px] desktop:leading-[38px]">
                  {plan.price}
                </span>
                <span className="text-[13px] leading-5 text-ink-2">{plan.period}</span>
              </p>
            </article>
          ))}
        </div>
      </Frame>

      <Frame className="py-24 desktop:py-32">
        <div className="flex flex-col items-start gap-6 desktop:items-center desktop:gap-8 desktop:text-center">
          <h2 className="text-[38px] font-medium leading-[42px] tracking-[-0.035em] text-ink desktop:text-[64px] desktop:leading-[64px]">
            Count faster. Count smarter.
          </h2>
          <StoreCta />
        </div>
      </Frame>
    </>
  );
}
