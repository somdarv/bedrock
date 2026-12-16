import { Fragment } from "react";
import { type DocumentRecord } from "@/lib/documents/registry";
import { DocumentFooter } from "./document-footer";
import {
  Bullet,
  BulletList,
  Eyebrow,
  Figure,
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

const WORK: { title: string; items: React.ReactNode[] }[] = [
  {
    title: "1. Set every listing right",
    items: [
      "One name, one mobile number for calls and WhatsApp, the same address and hours everywhere.",
      "Google, Bolt Food, TripAdvisor, Instagram, TikTok, Facebook and WhatsApp Business.",
      "Then Apple Maps and Bing, and the directories that show a wrong name.",
    ],
  },
  {
    title: "2. Shoot our own photos and videos",
    items: [
      <>
        Three shoots: the <strong>place</strong>, the <strong>food</strong> and the{" "}
        <strong>experience</strong>.
      </>,
      "The experience is the evenings, the sunsets, the live bands and the rest of a night at Candy’s.",
      "Every dish photographed for Google and Bolt.",
      "After that, two shoot days a month.",
    ],
  },
  {
    title: "3. Post every week",
    items: [
      "Short videos with a face, a price or the place.",
      "Live band nights and events announced days or a week ahead, with clips from the last one.",
      "For visitors from abroad: a Ghana food guide, getting to Kokrobite, what a meal costs, and more.",
      "We plan ahead for the summer and the next holiday season, when visitors and people touring West Africa come for the sun.",
      "For locals too: posts that inform, teach and make people curious, alongside the trends.",
    ],
  },
  {
    title: "4. Bring guests back",
    items: [
      "A simple way to collect the phone numbers of walk in guests, if Candy’s does not do this already.",
      "Bolt orders already give us the phone numbers of guests who order.",
      "We use these numbers to invite guests back and ask for reviews, by SMS and WhatsApp.",
      "Every review answered within two days.",
    ],
  },
  {
    title: "5. Boost what works",
    items: [
      "We watch which posts do best and pay to boost them on social media.",
      "We can also boost something you want pushed, like a band night or a new dish.",
      "Google Ads and TikTok ads are open to us too, depending on what is working.",
      "The ad money is separate from our fee. We agree each spend with you first.",
    ],
  },
];

/**
 * The split the owner set on 16/12/2026: the main page carries the experience, stories carry
 * the plates, prices and recycled cuts. Coca-Cola and Zen Garden are the owner's examples.
 */
const SPLIT: { where: string; what: string; how: string }[] = [
  {
    where: "Main page",
    what: "The experience",
    how: "The sunset from the rooftop, band nights, the evenings, the food arriving, people eating and tasting. Prices and promos go here only for something big, like a special night.",
  },
  {
    where: "Stories",
    what: "About four days a week, mostly recycled",
    how: "Plates and prices, short cuts of older videos, outtakes from the shoots, clips your staff send, and guests who tag Candy’s. Stories last a day, so the same plate can come back next week.",
  },
];

/** What the pilot is really for. The owner asked that the rough start be admitted plainly. */
const PILOT_FOR = [
  "Our videographers learn the place and the people.",
  "We fix the shoot days with you.",
  "We spend evenings at Candy’s ourselves.",
  "We learn what to capture and what people respond to.",
];

/** How a pilot week runs. 15 videos and 12 photos a month, set by the owner on 16/12/2026. */
const PILOT_HOW = [
  "Each Friday we send you the posts for Monday to Sunday. You review them over the weekend, and we start posting on Monday.",
  "Each month: 15 short videos and 12 photos on the main pages of TikTok, Instagram and Facebook.",
  "Stories on about four days a week, spread across the week. Something goes out every day.",
  "One Google post a week.",
  "Your staff film anything interesting when guests are in and send it to us. We edit it into posts.",
  "A one page report at the end of each month: what worked, how far we got and what it brought in.",
];

type Slot = "Video" | "Photo";

/**
 * A sample 30 days: day 1 is the first Monday of the pilot. Mondays carry a story only. Two
 * band Saturdays carry a video and a photo. 15 videos and 12 photos, 27 main page posts.
 */
const MONTH: [Slot, string][][] = [
  [],
  [["Video", "First look at Candy’s"]],
  [["Photo", "The rooftop"]],
  [["Video", "Sunset from the rooftop"]],
  [["Photo", "A Friday table"]],
  [["Video", "Saturday night"]],
  [["Video", "Sunday lunch"]],
  [],
  [["Photo", "Jollof arrives"]],
  [["Video", "Beach to the table"]],
  [["Photo", "Drinks at dusk"]],
  [["Video", "Getting to Candy’s"]],
  [
    ["Video", "Band night"],
    ["Photo", "Band night"],
  ],
  [["Photo", "Lazy Sunday"]],
  [],
  [["Video", "First taste"]],
  [["Photo", "The sea view"]],
  [["Video", "Banku and tilapia"]],
  [["Photo", "The Friday crowd"]],
  [["Video", "Saturday night"]],
  [["Video", "Sunday with family"]],
  [],
  [["Photo", "The kitchen at work"]],
  [["Video", "What GH₵200 buys two"]],
  [["Photo", "Golden hour"]],
  [["Video", "Friday on the rooftop"]],
  [
    ["Video", "Band night"],
    ["Photo", "Band night"],
  ],
  [["Photo", "Sunday sea breeze"]],
  [],
  [["Video", "The month at Candy’s"]],
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Story days, four a week and moved around. Monday always, since it has no main post. */
const STORY_DAYS = new Set([1, 3, 5, 6, 8, 9, 11, 14, 15, 17, 19, 20, 22, 23, 25, 28, 29, 30]);

/**
 * Calendar marks. Rebuilt on 16/12/2026 for contrast: the old photo and story chips sat on fills
 * one step apart and vanished in print. Video is black, photo is a deep sand with dark text, and
 * a story has a dashed outline, so the three differ in shape as well as tone.
 */
const SAND = "bg-[#d3cbbb]";
const MARK = "block rounded-[4px] px-1.5 py-[3px] font-medium";
const MARK_TONE = {
  Video: "bg-[#131211] text-white",
  Photo: `${SAND} text-[#12110f]`,
} as const;

/** Dashed, like the ring round a story on Instagram and TikTok: here today, gone tomorrow. */
function StoryMark({ label = "Story" }: { label?: string }) {
  return (
    <span className="block rounded-[4px] border-[1.5px] border-dashed border-[#131211] bg-white px-1.5 py-[2px] font-medium text-[#12110f]">
      {label}
    </span>
  );
}

const VIDEO_COUNT = MONTH.flat().filter(([slot]) => slot === "Video").length;
const PHOTO_COUNT = MONTH.flat().filter(([slot]) => slot === "Photo").length;

/** The key and the month's totals, read before the calendar. */
function MonthKey() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[10px] bg-[var(--doc-fill-quiet)] px-5 py-2.5 text-[12px] text-[var(--doc-ink-body)]">
      <span className="flex items-center gap-2">
        <span className={`${MARK} ${MARK_TONE.Video}`}>Video</span>
        Main page, {VIDEO_COUNT} a month
      </span>
      <span className="flex items-center gap-2">
        <span className={`${MARK} ${MARK_TONE.Photo}`}>Photo</span>
        Main page, {PHOTO_COUNT} a month
      </span>
      <span className="flex items-center gap-2">
        <StoryMark />
        {STORY_DAYS.size} days a month, a mix of everything
      </span>
      <span className="ml-auto font-semibold text-[var(--doc-ink)]">
        Something goes out every day
      </span>
    </div>
  );
}

/** One sample video, shot by shot. */
const STORYBOARD: [string, string][] = [
  ["0 to 3 s", "The sun low over the sea, music from the bar. On screen: 6:12 pm, Kokrobite."],
  ["3 to 8 s", "A cold drink set down on a rooftop table, the sea behind it."],
  ["8 to 15 s", "Friends laughing. A plate of grilled tilapia arrives."],
  ["15 to 20 s", "The sun touches the water. On screen: Candy’s, Kokrobite."],
];

/** The fee, set by the owner on 16/12/2026. Stated once here and used by the price part. */
const MONTHLY_FEE = 3500;
const PILOT_MONTHS = 2;
const ghs = (n: number) => `GHS ${n.toLocaleString("en-GB")}`;

const COVERED = [
  "Two shoot days a month",
  "15 videos and 12 photos",
  "Stories four days a week",
  "One Google post a week",
  "Review replies and messages",
  "Pages run around the clock",
  "A report each month",
];

const YOURS = [
  "Access to the Google listing account.",
  "One number for calls and WhatsApp.",
  "The one name we use for Candy’s everywhere.",
];

const DATES: [string, string][] = [
  ["First", "You send the three things. We fix the listings in two days."],
  ["Then", "The first shoot, on a day we agree. The pilot starts after it."],
  ["End of the pilot", "We review it together and decide the next step"],
];

const CONTACTS = [
  ["WhatsApp", "050 988 6584"],
  ["Phone", "+233 59 212 3054"],
  ["Email", "hello@saharabasetech.com"],
];

const WEEKS = Array.from({ length: Math.ceil(MONTH.length / 7) }, (_, w) =>
  MONTH.slice(w * 7, w * 7 + 7),
);

/** The same month on a phone: one block a week, one row a day, so no topic is cut short. */
function MonthList() {
  return (
    <div className="mt-3 space-y-3 sm:hidden print:hidden">
      {WEEKS.map((days, w) => (
        <div key={w} className="overflow-hidden rounded-[10px] bg-[#e1ddd4] text-[13px] leading-[1.3]">
          <p className="bg-[#f1efea] px-3 py-1.5 font-bold text-[#12110f]">Week {w + 1}</p>
          <div className="space-y-[2px] pt-[2px]">
            {days.map((posts, d) => {
              const day = w * 7 + d + 1;
              return (
                <div key={d} className="flex items-start gap-3 bg-white px-3 py-2">
                  <span className="w-[3.25rem] shrink-0 pt-[3px] font-semibold text-[#63615a]">
                    {WEEKDAYS[d]} {day}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                    {posts.map(([slot, topic], n) => (
                      <span key={n} className={`${MARK} ${MARK_TONE[slot]}`}>
                        {topic}
                      </span>
                    ))}
                    {STORY_DAYS.has(day) && <StoryMark />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The sample month: a week label, then Monday to Sunday. White days sit on a darker ground, so
 * each day stands apart without a border. The header is a light fill: black there drew the eye
 * away from the posts (owner, 16/12/2026).
 */
function MonthGrid() {
  const weeks = WEEKS;
  return (
    <div className="mt-3 hidden overflow-hidden rounded-[10px] bg-[#e1ddd4] text-[12px] leading-[1.25] sm:block print:block">
      <div className="grid grid-cols-[3.75rem_repeat(7,minmax(0,1fr))] gap-[2px]">
        <div className="bg-[#f1efea]" />
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="bg-[#f1efea] py-1.5 text-center text-[13px] font-bold text-[#12110f]"
          >
            {d}
          </div>
        ))}
        {weeks.map((days, w) => (
          <Fragment key={w}>
            <div className="flex items-start justify-center bg-[#f1efea] pt-2 font-bold text-[#12110f]">
              Wk {w + 1}
            </div>
            {WEEKDAYS.map((_, d) => {
              const day = w * 7 + d + 1;
              const posts = days[d];
              if (!posts) return <div key={d} className="bg-[var(--doc-fill-quiet)]" />;
              return (
                <div key={d} className="flex min-h-[3.9rem] flex-col gap-[3px] bg-white px-2 py-1.5">
                  <span className="font-semibold text-[#63615a]">{day}</span>
                  {posts.map(([slot, topic], n) => (
                    <span key={n} className={`${MARK} ${MARK_TONE[slot]}`}>
                      {topic}
                    </span>
                  ))}
                  {STORY_DAYS.has(day) && <StoryMark />}
                </div>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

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
 *  - No "We give first" panel, by the owner's choice on 16/12/2026. The fee, GHS 3,500 a month,
 *    was added the same day.
 *  - "People who buy from boat" was read as Bolt Food buyers.
 */
export function CandysVisibilityProposal({ record }: { record: DocumentRecord }) {
  return (
    <div className="[&_p]:text-pretty">
      <VerifyLine record={record} />
      <Letterhead record={record} />

      <Section className="mb-8">
        <Eyebrow>Prepared For</Eyebrow>
        {/* The leading is set here because Heading's size class knocks out its own leading. */}
        <Heading size="h2" className="mt-1 leading-[1.15]">
          Candy’s Restaurant and Lounge Bar, Kokrobite
        </Heading>
        <P className="mt-3">
          This document shows where Candy’s stands online today, and where we can take it. Your logo
          and colours stay as they are.
        </P>
        <P className="mt-3">
          Treat it as a starting point. The numbers, the length of the pilot and the plan itself can
          all change once we talk it through with you.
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
            <div key={w.title}>
              <p className="break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
                {w.title}
              </p>
              <BulletList className="mt-2 space-y-1.5">
                {w.items.map((item, n) => (
                  <Bullet key={n}>{item}</Bullet>
                ))}
              </BulletList>
            </div>
          ))}
        </div>
      </Section>

      <Section className="mb-8">
        <H>The main page shows the experience</H>
        <P>
          A stranger who opens Candy’s page should feel the evening before they see a price. So the
          main page carries the experience, and the stories carry the rest.
        </P>
        <table className="doc-table mt-4">
          <tbody>
            {SPLIT.map((row) => (
              <tr key={row.where}>
                <td className="block pb-0 max-sm:rounded-none sm:table-cell sm:pb-[0.8rem] align-top font-semibold text-[var(--doc-ink)] sm:w-[9rem]">
                  {row.where}
                </td>
                <td className="block pt-1 sm:table-cell sm:pt-[0.8rem]">
                  <span className="block font-semibold text-[var(--doc-ink)]">{row.what}</span>
                  {row.how}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <P className="mt-4">
          Coca-Cola is the best known example. Its adverts show people and the moment they share. The
          bottle is only part of the scene. Closer to home, Zen Garden in Labone sells its nights:
          live bands, palm wine music, jazz and the crowd. That is what we aim for.
        </P>
        <P className="mt-3">
          It will be hard to get right. We would still rather set this habit from the first post than
          fill the page with price lists and try to change it later. People come to know a page by
          what it shows them.
        </P>
      </Section>

      <Section className="mb-8">
        <H>The two month pilot</H>
        <P>
          The pilot runs for two months. The aim is to get activity up on social media. It opens by
          introducing Candy’s to people who have not been. We post every week, count what works, and
          decide the next step with you.
        </P>
        <P className="mt-3">
          The first weeks will not look the way we want. The pilot is when we set up the work behind
          the posts:
        </P>
        <BulletList className="mt-2 space-y-1.5">
          {PILOT_FOR.map((f) => (
            <Bullet key={f}>{f}</Bullet>
          ))}
        </BulletList>
        <P className="mt-3">By the third month we expect to be in a rhythm.</P>
        <p className="mt-5 break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
          How it works
        </p>
        <BulletList className="mt-2 space-y-1.5">
          {PILOT_HOW.map((h) => (
            <Bullet key={h}>{h}</Bullet>
          ))}
        </BulletList>
        <P className="mt-3">
          The report measures from where Candy’s stands today: 42 Google reviews at 4.3, 38 Bolt
          ratings at 4.3 and no social pages. Nobody can promise a set number of followers or
          guests.
        </P>
      </Section>

      <Section avoidBreak className="page-landscape mb-8">
        <H>A month of posts</H>
        <P>
          Thirty days at {VIDEO_COUNT} videos and {PHOTO_COUNT} photos. Day 1 is the first Monday of
          the pilot. Mondays carry a story only, and the two band nights get a video and a photo
          each. The topics are examples, and you can change any of them.
        </P>
        <MonthKey />
        <MonthGrid />
        <MonthList />
      </Section>

      <Section className="mb-8">
        <H>What a post looks like</H>
        <p className="mt-1 break-after-avoid text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
          A video for the main page: sunset from the rooftop, 20 seconds
        </p>
        <div className="avoid-break mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STORYBOARD.map(([time, shot]) => (
            <div
              key={time}
              className="rounded-[var(--doc-r-inset)] bg-[var(--doc-fill)] p-3 text-[length:var(--doc-t-xs)] leading-[1.5] text-[var(--doc-ink-body)]"
            >
              <span className="mb-1 block font-semibold text-[var(--doc-ink)]">{time}</span>
              {shot}
            </div>
          ))}
        </div>
        <P className="mt-2">
          Caption: “The sun goes down right here every evening. Come early for a rooftop table.”
        </P>
        <div className="avoid-break mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--doc-r-inset)] bg-[var(--doc-fill)] p-4">
            <p className="text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
              A photo for the main page
            </p>
            <p className="mt-1 text-[length:var(--doc-t-xs)] leading-[1.6] text-[var(--doc-ink-body)]">
              Two guests just up from the beach, sand still on their feet. A hand sets special jollof
              in front of them. Late afternoon light. No price. Caption: “The beach first. Then
              jollof at Candy’s.”
            </p>
          </div>
          <div className="rounded-[var(--doc-r-inset)] bg-[var(--doc-fill)] p-4">
            <p className="text-[length:var(--doc-t-body)] font-bold text-[var(--doc-ink)]">
              A story
            </p>
            <p className="mt-1 text-[length:var(--doc-t-xs)] leading-[1.6] text-[var(--doc-ink-body)]">
              The same jollof, cut from the shoot. A price sticker reads GH₵120, with a button to
              order on Bolt or message on WhatsApp. It can run again any week.
            </p>
          </div>
        </div>
      </Section>

      <Section avoidBreak className="mb-8">
        <H>The price</H>
        <Panel tone="base">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <Figure value={ghs(MONTHLY_FEE)} caption="a month" />
            <p className="max-w-[20rem] text-[length:var(--doc-t-xs)] leading-[1.6] text-[var(--doc-ink-body)] sm:text-right">
              The two month pilot comes to {ghs(MONTHLY_FEE * PILOT_MONTHS)}. Ad money for boosts
              is separate.
            </p>
          </div>
          <BulletList className="mt-4 grid space-y-0 gap-y-1 sm:grid-cols-2 sm:gap-x-8">
            {COVERED.map((c) => (
              <Bullet key={c}>{c}</Bullet>
            ))}
          </BulletList>
        </Panel>
      </Section>

      <Section avoidBreak className="mb-8">
        <H>What we need from you</H>
        <BulletList className="space-y-1.5">
          {YOURS.map((y) => (
            <Bullet key={y}>{y}</Bullet>
          ))}
        </BulletList>
      </Section>

      <Section avoidBreak className="mb-8">
        <H>Timeline</H>
        <table className="doc-table">
          <tbody>
            {DATES.map(([when, what]) => (
              <tr key={when}>
                <td className="block pb-0 max-sm:rounded-none sm:table-cell sm:pb-[0.8rem] align-top font-semibold whitespace-nowrap text-[var(--doc-ink)] sm:w-[11rem]">
                  {when}
                </td>
                <td className="block pt-1 sm:table-cell sm:pt-[0.8rem]">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section avoidBreak className="mb-6">
        <Panel tone="ink">
          <Heading className="font-bold">Next steps</Heading>
          <P className="mt-3">
            Tell us what to change. Then we start.
          </P>
          <dl className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {CONTACTS.map(([label, value]) => (
              <div key={label} className="flex gap-2 text-[length:var(--doc-t-xs)]">
                <dt className="text-[var(--doc-ink-soft)]">{label}</dt>
                <dd className="font-medium text-[var(--doc-ink)]">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </Section>

      <Section avoidBreak>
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
