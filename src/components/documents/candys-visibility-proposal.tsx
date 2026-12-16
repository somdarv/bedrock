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
      "After that, one shoot every two weeks.",
    ],
  },
  {
    title: "3. Post every week",
    items: [
      "Short videos with a face or a price: a plate and its price, sunset from the balcony.",
      "Live band nights: announced on Thursday, clips on the night.",
      "For visitors from abroad: Detty December, a Ghana food guide, getting to Kokrobite.",
    ],
  },
  {
    title: "4. Bring guests back",
    items: [
      "A code on each table lets guests join Candy’s list by choice.",
      "One message a week by SMS or WhatsApp: “This weekend at Candy’s”.",
      "A thank you the day after a visit, with the link to review.",
      "Every review answered within two days.",
    ],
  },
];

const YOURS = [
  "Confirm the name, and send us the logo files.",
  "Choose one mobile number for calls and WhatsApp.",
  "Tell us who set up the Google listing, so we can get access.",
  "Name one staff member to answer messages within minutes.",
  "Approve each week’s posts within a day.",
  "Take card payment, since visitors from abroad carry cards.",
  "Put mosquito repellent on the tables from 5 pm.",
];

const DATES: [string, string][] = [
  ["By 19 Dec", "Your answers, the number and the logins"],
  ["19 Dec", "First shoot: the place and the food"],
  ["By 24 Dec", "Google, Bolt and the socials set right, before Boxing Day"],
  ["4 Jan to 28 Feb", "The two month pilot: posts every week"],
  ["8 to 16 Jan", "Second and third shoots. The website goes live."],
  ["1 Feb", "First monthly report"],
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
        <Note className="mt-3">These dates hold if your answers reach us by 19 December.</Note>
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
