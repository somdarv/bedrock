import { type DocumentRecord } from "@/lib/documents/registry";
import { DocumentFooter } from "./document-footer";
import {
  Bullet,
  BulletList,
  Eyebrow,
  Heading,
  Letterhead,
  Note,
  P,
  Panel,
  Section,
  VerifyLine,
} from "./doc-ui";

const FOUND = [
  "Google, Bolt and three directories show Candy’s under five different names.",
  "The number on Google is a landline, so visitors cannot WhatsApp it.",
  "Bolt shows stock photos, not your food.",
  "You have 42 Google reviews at 4.3 stars. None has a reply.",
  "There is no Instagram, TikTok, Facebook or TripAdvisor page for Candy’s.",
  "Guests love the breeze and the sea view. They complain about mosquitoes.",
];

const WORK: { title: string; items: string[] }[] = [
  {
    title: "1. Set every listing right",
    items: [
      "One name, one mobile number for calls and WhatsApp, the same address and hours everywhere.",
      "Google, Bolt Food, TripAdvisor, Instagram, TikTok, Facebook and WhatsApp Business.",
      "A one page website with the menu, a map, hours and a WhatsApp button.",
      "Then Apple Maps and Bing, and the directories that show a wrong name.",
    ],
  },
  {
    title: "2. Shoot our own photos and video",
    items: [
      "Three shoots: the place and the food, the evening and sunset, a live band night.",
      "Every dish photographed at its menu price, for Google, Bolt and the website.",
      "After that, one shoot every three to four weeks.",
    ],
  },
  {
    title: "3. Post every week",
    items: [
      "Short videos with a face or a price: a plate and its price, sunset from the rooftop, drinks being made, the kitchen at work, guests at the table, and more.",
      "Live band nights: announced on Thursday, clips on the night.",
      "For visitors from abroad: Detty December, a Ghana food guide, getting to Kokrobite, what a meal costs, and more.",
    ],
  },
  {
    title: "4. Bring guests back",
    items: [
      "A simple way to collect guests’ phone numbers at Candy’s.",
      "Bolt orders already give us the phone numbers of guests who order.",
      "We use these numbers to invite guests back by SMS and WhatsApp.",
      "Every review answered within two days.",
    ],
  },
];

/** How a pilot week runs. Volumes fit a shoot every three to four weeks. */
const PILOT_HOW = [
  "Each Monday we send you the week’s posts. You approve them within a day.",
  "About five posts a week: 10 short videos and 12 photos a month, on TikTok, Instagram and Facebook.",
  "One Google post a week. Your staff posts WhatsApp Status every day.",
  "Each video carries a code word. A guest who says it at the table tells us which video brought them.",
  "A one page report on 1 February and 1 March. We review together on 3 March.",
];

const MONTHS: [string, string, string][] = [
  [
    "January",
    "Be found, and look real",
    "Show the place, the rooftop, the food with prices and the way in. Close Detty December. First live band clips after the 16 January shoot.",
  ],
  [
    "February",
    "Be seen, and bring guests back",
    "Live band nights every week. Valentine’s dinner by the sea on 14 February. The food guide for visitors. The first messages to the guest list.",
  ],
];

/** Samples, not a fixed list. The patron can change any of them before we film. */
const IDEAS: [string, string][] = [
  [
    "A plate and its price",
    "Special jollof leaves the kitchen and lands on a rooftop table, price on screen.",
  ],
  ["What GH₵200 buys two people", "We order for two and show the bill."],
  ["Sunset from the rooftop", "One still shot, the time on screen."],
  ["From the beach to the table", "Guests walk up from the sand to a full plate."],
  ["How to eat banku and tilapia", "A staff member shows a visitor, step by step."],
  ["Getting to Candy’s", "The drive from the Kokrobite junction, landmarks on screen."],
  ["Meet the cook", "A face, a name and a favourite dish."],
  ["Live band this Saturday", "Last week’s best clip, with the next date on screen."],
  ["Valentine’s by the sea", "A table for two at sunset, with the set menu and price."],
  ["Catch of the day", "Filmed each morning on the business phone for WhatsApp Status."],
];

const YOURS = ["Access to the Google listing account.", "One number for calls and WhatsApp."];

const DATES: [string, string][] = [
  ["By 19 Dec", "Google access and the one number, from you"],
  ["19 Dec", "First shoot: the place and the food"],
  ["By 24 Dec", "Google, Bolt and the socials set right, before Boxing Day"],
  ["4 Jan to 28 Feb", "The two month pilot: posts every week"],
  ["8 to 16 Jan", "Second and third shoots. The website goes live."],
  ["1 Feb and 1 Mar", "Monthly reports"],
  ["3 Mar", "We review the pilot together"],
];

const CONTACTS = [
  ["WhatsApp", "050 988 6584"],
  ["Phone", "+233 59 212 3054"],
  ["Email", "hello@saharabasetech.com"],
];

function H({ children }: { children: React.ReactNode }) {
  return <Heading className="mb-3 break-after-avoid font-bold">{children}</Heading>;
}

/**
 * Candy's Restaurant and Lounge Bar, Kokrobite: one identity online, our own photos, weekly
 * posts and messages that bring guests back.
 *
 *  - Rewritten short on 16/12/2026 at the owner's ask: plain formatting, four pages at most,
 *    straight to the point, no shared folder. The diagram version is in git (69b3006).
 *  - Not a rebrand. The logo and colours stay.
 *  - No price yet and no "We give first" panel, by the owner's choice on 16/12/2026.
 *  - "People who buy from boat" was read as Bolt Food buyers.
 */
export function CandysVisibilityProposal({ record }: { record: DocumentRecord }) {
  return (
    <div className="[&_p]:text-pretty">
      <VerifyLine record={record} />
      <Letterhead record={record} />

      <Section className="mb-8">
        <Eyebrow>Prepared For</Eyebrow>
        <Heading size="h2" className="mt-3">
          Candy’s Restaurant and Lounge Bar, Kokrobite
        </Heading>
        <P className="mt-5">
          Saharabase Technologies is a digital agency in Accra. When we met on 14 December, you
          asked us to make Candy’s easy to find online, and the same everywhere. Your logo and
          colours stay as they are. This is how we would do it.
        </P>
      </Section>

      <Section className="mb-8">
        <H>What we found online</H>
        <BulletList className="space-y-1.5">
          {FOUND.map((f) => (
            <Bullet key={f}>{f}</Bullet>
          ))}
        </BulletList>
      </Section>

      <Section className="mb-8">
        <H>What we will do</H>
        <div className="space-y-4">
          {WORK.map((w) => (
            <div key={w.title} className="avoid-break">
              <p className="text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
                {w.title}
              </p>
              <BulletList className="mt-2 space-y-1.5">
                {w.items.map((i) => (
                  <Bullet key={i}>{i}</Bullet>
                ))}
              </BulletList>
            </div>
          ))}
        </div>
      </Section>

      <Section className="mb-8">
        <H>The two month pilot</H>
        <P>
          January and February are a test. We post every week, count what works, and decide the next
          step with you.
        </P>
        <p className="mt-5 break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
          How it works
        </p>
        <BulletList className="mt-2 space-y-1.5">
          {PILOT_HOW.map((h) => (
            <Bullet key={h}>{h}</Bullet>
          ))}
        </BulletList>
        <p className="mt-5 break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
          Month by month
        </p>
        <table className="doc-table mt-2">
          <tbody>
            {MONTHS.map(([month, aim, what]) => (
              <tr key={month}>
                <td className="w-[8rem] align-top font-semibold text-[var(--doc-ink)]">{month}</td>
                <td>
                  <span className="block font-semibold text-[var(--doc-ink)]">{aim}</span>
                  {what}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
          Ten video ideas
        </p>
        <table className="doc-table mt-2">
          <tbody>
            {IDEAS.map(([idea, how]) => (
              <tr key={idea}>
                <td className="w-[14rem] align-top font-semibold text-[var(--doc-ink)]">{idea}</td>
                <td>{how}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Note className="mt-3">These are samples. You can change any of them before we film.</Note>
      </Section>

      <Section className="mb-8">
        <H>What we need from you</H>
        <BulletList className="space-y-1.5">
          {YOURS.map((y) => (
            <Bullet key={y}>{y}</Bullet>
          ))}
        </BulletList>
      </Section>

      <Section className="mb-8">
        <H>How we measure it</H>
        <P>
          We start from 42 Google reviews at 4.3, 38 Bolt ratings at 4.3, and no social pages. Each
          month you get one page on what we posted and what it brought in. Nobody can promise a set
          number of followers or guests.
        </P>
      </Section>

      <Section className="mb-8">
        <H>Timeline</H>
        <table className="doc-table">
          <tbody>
            {DATES.map(([when, what]) => (
              <tr key={when}>
                <td className="w-[11rem] font-semibold whitespace-nowrap text-[var(--doc-ink)]">
                  {when}
                </td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Note className="mt-3">These dates hold if we have both by 19 December.</Note>
      </Section>

      <Section avoidBreak>
        <Panel tone="ink">
          <Heading className="font-bold">Next steps</Heading>
          <P className="mt-3">
            Tell us what to change. Then we agree the fee and start with the first shoot.
          </P>
          <dl className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {CONTACTS.map(([label, value]) => (
              <div key={label} className="flex gap-2 text-[length:var(--doc-t-xs)]">
                <dt className="text-[var(--doc-ink-soft)]">{label}</dt>
                <dd className="font-medium text-[var(--doc-ink)]">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </Section>

      <Section avoidBreak className="mb-10">
        <p className="text-[length:var(--doc-t-body)] font-semibold text-[var(--doc-ink)]">
          Richard Somda
        </p>
        <Note className="mt-1">Creative Director</Note>
        <Note>Saharabase Technologies</Note>
      </Section>

      <DocumentFooter record={record} />
    </div>
  );
}
