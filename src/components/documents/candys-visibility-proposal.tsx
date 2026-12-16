import { cn } from "@/lib/utils";
import { type DocumentRecord } from "@/lib/documents/registry";
import { DocumentFooter } from "./document-footer";
import {
  Bullet,
  BulletList,
  DetailList,
  DetailRow,
  Eyebrow,
  Heading,
  Inset,
  Lead,
  Letterhead,
  Note,
  P,
  Panel,
  Section,
  VerifyLine,
} from "./doc-ui";
import {
  Arrow,
  BODY,
  Bridge,
  DotList,
  Head,
  INK,
  KeyItem,
  MICRO,
  Part,
  SM,
  SOFT,
  STEP_BG,
  STEP_SOFT,
  Steps,
  TONE,
  TONE_SOFT,
  XS,
  type Step,
  type StepTone,
  type Tone,
} from "./plan-ui";

/* ── Cover ──────────────────────────────────────────────────────────── */

const SCOPE = [
  "One name and one number on every page",
  "Google, TripAdvisor and Bolt Food set right",
  "Instagram, TikTok and Facebook opened under one handle",
  "WhatsApp Business and a one page website",
  "Every photo and video shot by us",
  "Posts every week for two months",
  "SMS and WhatsApp messages that bring guests back",
];

/* ── 01 What we found ───────────────────────────────────────────────── */

/** From our talk on 14/12/2026 and the check of 15/12/2026, made signed out like a stranger. */
const FOUND: { see: string; so: string }[] = [
  {
    see: "Google, Bolt and three directories show Candy’s under five different names.",
    so: "One name, spelt one way, on every page.",
  },
  {
    see: "The number on Google is a landline. Visitors cannot WhatsApp it.",
    so: "One mobile number for calls and WhatsApp.",
  },
  {
    see: "Bolt shows stock photos, with a line saying the images are for presentation only.",
    so: "We photograph every dish, at the price on your menu.",
  },
  {
    see: "You have 42 reviews on Google at 4.3 stars. None has a reply.",
    so: "Every review gets a reply within two days.",
  },
  {
    see: "We found no Instagram, TikTok, Facebook or TripAdvisor page for Candy’s.",
    so: "We open them under one handle, with the same facts.",
  },
  {
    see: "Guests from Wales and Germany praise the breeze, the sea view and the staff.",
    so: "We speak to visitors from abroad, in plain English.",
  },
  {
    see: "Two complaints repeat: mosquitoes at dusk and a plate billed that nobody ordered.",
    so: "A few fixes on your side, in part 11.",
  },
];

const QUESTIONS = [
  "Does Candy’s take card payment today?",
  "Do your menu prices match Bolt’s?",
  "Which nights does the live band play?",
  "Will you appear on camera?",
  "Which landmark should the address name?",
  "Does Candy’s hold a Ghana Tourism Authority licence?",
];

/* ── 02 Our approach ────────────────────────────────────────────────── */

const APPROACH: { tone: Tone; title: string; how: string }[] = [
  { tone: "ours", title: "Be found", how: "The same facts on every page where people look" },
  { tone: "ours", title: "Look real", how: "Your own photos and video, shot by us" },
  { tone: "ours", title: "Be seen", how: "Posts every week, and every review answered" },
  {
    tone: "yours",
    title: "Bring guests back",
    how: "Your staff collects numbers and replies. We write the messages.",
  },
];

/* ── 03 One set of facts ────────────────────────────────────────────── */

const FACTS = [
  "The name",
  "One mobile number",
  "The address, with a landmark and the code GM33+9W",
  "Opening hours and live band nights",
  "Your logo and colours, as they are",
  "Cash, MoMo and card",
  "The menu, with prices",
  "The photo library",
];

const PAGES = [
  "Google",
  "TripAdvisor",
  "Bolt Food",
  "Instagram",
  "TikTok",
  "Facebook",
  "WhatsApp Business",
  "Your website",
  "Apple Maps",
  "Every directory",
];

/* ── 04 Where Candy's will be listed ────────────────────────────────── */

const STAGES: { when: string; title: string; tone: Tone; items: string[] }[] = [
  {
    when: "With the first photos",
    title: "Stage 1",
    tone: "ours",
    items: [
      "Google, with Bar and Seafood added as kinds of place",
      "TripAdvisor, written for visitors from abroad",
      "Bolt Food, with real photos of each dish",
      "Instagram, TikTok and Facebook",
      "WhatsApp Business, with the menu in it",
      "A one page website",
    ],
  },
  {
    when: "After the second shoot",
    title: "Stage 2",
    tone: "oursLight",
    items: [
      "Apple Maps, which iPhone visitors use",
      "Bing Places",
      "Foursquare, which feeds other map apps",
      "Glovo, if it delivers to Kokrobite",
    ],
  },
  {
    when: "Then",
    title: "Stage 3",
    tone: "oursLight",
    items: [
      "Five directories that copied a wrong name, corrected",
      "Visit Ghana, if you hold a tourism licence",
      "Time Out Accra and Wanderlog, pitched to their writers",
    ],
  },
];

const SITE = [
  "The menu",
  "A map",
  "Opening hours",
  "Live band nights",
  "A WhatsApp button",
  "Photos",
];

/* ── 05 Photos and video ────────────────────────────────────────────── */

const BATCHES: { n: number; title: string; when: string; what: string; goes: string }[] = [
  {
    n: 1,
    title: "The place and the food",
    when: "Daytime, in good light",
    what: "The sign, the way in, the dining room, the sea view, the restrooms, and your ten best selling dishes",
    goes: "Google, TripAdvisor, Bolt and the website",
  },
  {
    n: 2,
    title: "The evening",
    when: "5 pm to 8 pm",
    what: "Sunset from the balcony, drinks being made, the lights coming on, guests at ease",
    goes: "Instagram, TikTok, Google and Apple Maps",
  },
  {
    n: 3,
    title: "Live band and people",
    when: "A live band night",
    what: "The band, guests dancing, groups and birthdays, your staff",
    goes: "TikTok, Instagram and Facebook",
  },
];

/* ── 06 Who we talk to ──────────────────────────────────────────────── */

const AUDIENCES: { who: string; want: string; look: string; when: string }[] = [
  {
    who: "The evening crowd",
    want: "A quiet drink, the sunset, good music after work",
    look: "TikTok, Instagram, WhatsApp Status",
    when: "3 pm to 5 pm, while they choose where to go",
  },
  {
    who: "Beach visitors",
    want: "Food soon after the beach, a seat, a clean restroom",
    look: "Google Maps, then TikTok",
    when: "Friday afternoon and Saturday morning",
  },
  {
    who: "Visitors from abroad",
    want: "A good place they can trust before they land",
    look: "Google, TripAdvisor, Instagram, Apple Maps",
    when: "Weeks before they travel, and while they are here",
  },
  {
    who: "Bolt Food buyers",
    want: "Their usual dish, delivered",
    look: "Bolt, and the order button on Google",
    when: "Lunch and evening",
  },
  {
    who: "Groups and birthdays",
    want: "Space, a live band, a set menu",
    look: "Facebook, WhatsApp",
    when: "Two weeks before the date",
  },
];

/* ── 07 What we post ────────────────────────────────────────────────── */

const WEEK: { day: string; post: string; accent?: boolean }[] = [
  { day: "Mon", post: "A plate and its price" },
  { day: "Tue", post: "Food guide, or getting here" },
  { day: "Wed", post: "Meet the kitchen" },
  { day: "Thu", post: "This weekend at Candy’s", accent: true },
  { day: "Fri", post: "Sunset from the balcony" },
  { day: "Sat", post: "Beach to table, and live band clips", accent: true },
  { day: "Sun", post: "A clip from last night" },
];

const SERIES = [
  "“Special jollof, GH₵120”, filmed as it leaves the kitchen",
  "What GH₵200 buys two people at Candy’s",
  "Catch of the day, on WhatsApp Status each morning",
  "From the beach to the table",
  "The drive from the Kokrobite junction, with landmarks",
];

const ABROAD = [
  "Detty December: where to end a beach day in Kokrobite",
  "A Ghana food guide, with Candy’s plates as the example",
  "Your first time in Kokrobite: getting here, what a meal costs, how to pay",
];

/* ── 08 Card payment ────────────────────────────────────────────────── */

const CARD: Step[] = [
  { tone: "raised", sub: "A visitor", title: "Has a card, and few cedis" },
  { tone: "yours", sub: "At the till", title: "A card machine" },
  { tone: "clay", sub: "Then", title: "They pay, and come back" },
];

/* ── 09 Bringing guests back ────────────────────────────────────────── */

const LOOP: Step[] = [
  { tone: "yours", sub: "1", title: "A guest scans the code on the table" },
  { tone: "yours", sub: "2", title: "They join your list, by choice" },
  { tone: "ours", sub: "3", title: "Friday: “This weekend at Candy’s”" },
  { tone: "clay", sub: "4", title: "They come back" },
];

const MESSAGES: { what: string; when: string; to: string }[] = [
  {
    what: "Today at Candy’s, on WhatsApp Status",
    when: "Every day",
    to: "Everyone who saved the number",
  },
  { what: "This weekend at Candy’s", when: "Friday, 2 pm", to: "The list" },
  {
    what: "Live band tonight",
    when: "The afternoon of the night",
    to: "Guests from earlier band nights",
  },
  {
    what: "Bring your group for your birthday",
    when: "The week before their birthday month",
    to: "Guests who gave a birthday month",
  },
  {
    what: "Thank you, with the review link",
    when: "The day after a visit or a Bolt order",
    to: "Every guest",
  },
];

/* ── 10 Reviews ─────────────────────────────────────────────────────── */

const REVIEW: Step[] = [
  { tone: "yours", sub: "On the bill", title: "A code for Google, one for TripAdvisor" },
  { tone: "raised", sub: "The guest", title: "Leaves a review" },
  { tone: "ours", sub: "Within two days", title: "A reply, good or bad" },
];

/* ── 11 What Candy's fixes ──────────────────────────────────────────── */

const FIXES: { you: string; so: string; otherwise: string }[] = [
  {
    you: "Read the itemised bill back before payment",
    so: "Nobody pays for a plate they did not order",
    otherwise: "It becomes a review every visitor reads",
  },
  {
    you: "Keep one price list for the menu, Bolt and the website",
    so: "A guest pays the price they saw",
    otherwise: "They feel cheated, even by a few cedis",
  },
  {
    you: "Put repellent on every table from 5 pm",
    so: "Guests stay for the sunset",
    otherwise: "They leave early, and say why",
  },
  {
    you: "Keep one English speaker on every shift",
    so: "Visitors order with confidence",
    otherwise: "They order the one dish they know",
  },
  {
    you: "Keep the restroom clean, with soap",
    so: "Beach visitors stay to eat",
    otherwise: "They walk on",
  },
];

/* ── 12 What we can promise ─────────────────────────────────────────── */

const PROMISE = [
  "One set of facts on every page we list.",
  "Photos and video from every shoot.",
  "Posts on schedule, every week of the pilot.",
  "An honest report every month, including what did not work.",
];

const CANNOT = [
  "A set number of followers.",
  "A video that goes viral.",
  "A set number of guests.",
];

/** The starting point, from our check of 15/12/2026. */
const BASELINE: { value: string; what: string }[] = [
  { value: "42", what: "Google reviews, at 4.3 stars" },
  { value: "38", what: "Bolt ratings, at 4.3" },
  { value: "0", what: "Social media followers" },
  { value: "0", what: "Review replies" },
];

const MEASURE = [
  "Calls, direction requests and website taps, from Google",
  "Link taps, with a separate link for each platform",
  "Which video brought a guest, by a code word said at the table",
  "WhatsApp chats and bookings",
  "Bolt orders and rating",
  "Reviews and stars on Google and TripAdvisor",
  "The size of your guest list",
  "Walk-ins, by one question at the till: how did you hear of us?",
];

/* ── 13 What we need ────────────────────────────────────────────────── */

const NEEDS: { you: string; so: string; otherwise: string }[] = [
  {
    you: "Confirm the name, and send the logo files",
    so: "Every page shows one name and one look",
    otherwise: "We work from photos of your sign",
  },
  {
    you: "Choose one mobile number",
    so: "Calls and WhatsApp reach one phone",
    otherwise: "The landline stays on Google",
  },
  {
    you: "Tell us who set up your Google listing",
    so: "We get owner access and set it right",
    otherwise: "Google takes weeks to hand it over",
  },
  {
    you: "Name one staff member to reply to messages",
    so: "Every enquiry gets an answer in minutes",
    otherwise: "Enquiries go cold",
  },
  {
    you: "Approve each batch of posts within a day",
    so: "Posts go out on the day planned",
    otherwise: "Weekend posts miss the weekend",
  },
];

/* ── 14 The timeline ────────────────────────────────────────────────── */

const TIMELINE: { when: string; what: string; who: StepTone }[] = [
  { when: "17 to 19 Dec", what: "Your answers, the number and the logins", who: "yours" },
  { when: "18 to 23 Dec", what: "Stage 1 listings", who: "oursLight" },
  { when: "19 Dec", what: "Shoot 1: the place and the food", who: "oursLight" },
  { when: "21 to 24 Dec", what: "The first four videos", who: "oursLight" },
  { when: "26 Dec", what: "Boxing Day, a busy beach day", who: "clay" },
  { when: "31 Dec", what: "New Year’s Eve", who: "clay" },
  { when: "4 Jan to 28 Feb", what: "The two month pilot: posts every week", who: "oursLight" },
  { when: "8 Jan", what: "Shoot 2: the evening", who: "oursLight" },
  { when: "11 to 22 Jan", what: "Stage 2 listings", who: "oursLight" },
  { when: "15 Jan", what: "The website goes live", who: "oursLight" },
  { when: "16 Jan", what: "Shoot 3: a live band night", who: "oursLight" },
  { when: "1 Feb", what: "The first monthly report", who: "oursLight" },
  { when: "3 Mar", what: "We review the pilot together", who: "raised" },
];

/* ── 15 How we start ────────────────────────────────────────────────── */

type Who = "You" | "Us" | "Both of us";
const WHO_TONE: Record<Who, StepTone> = { You: "yours", Us: "ours", "Both of us": "raised" };

const START: { who: Who; title: string; detail: string }[] = [
  {
    who: "Both of us",
    title: "An agreement",
    detail: "What each side does, guests’ numbers included.",
  },
  {
    who: "Us",
    title: "A baseline",
    detail: "Taken on 15 December. We measure everything against it.",
  },
  {
    who: "You",
    title: "Access",
    detail: "Partner access for us. You stay the owner of every account.",
  },
  { who: "Both of us", title: "A two month pilot", detail: "January and February." },
  {
    who: "Both of us",
    title: "A review",
    detail: "We compare the numbers with the baseline. Then we decide together.",
  },
];

const NEXT: Step[] = [
  { tone: "raised", sub: "1", title: "You read the plan" },
  { tone: "raised", sub: "2", title: "You tell us what to change" },
  { tone: "raised", sub: "3", title: "We agree the fee and start" },
];

const CONTACTS = [
  ["WhatsApp", "050 988 6584"],
  ["Phone", "+233 59 212 3054"],
  ["Email", "hello@saharabasetech.com"],
];

/* ── Diagrams ───────────────────────────────────────────────────────── */

/** A cover value in one left-aligned column, as on the Ghana Student Awards proposal. */
function CoverValue({ children }: { children: React.ReactNode }) {
  return <span className="block sm:w-[26rem] sm:text-left">{children}</span>;
}

/** What we found on the left, what the plan does about it on the right. */
function Found() {
  const row =
    "grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)] sm:items-stretch sm:gap-2.5";
  const head = "rounded-[var(--doc-r-inset)] px-4 py-2 font-semibold";
  return (
    <div className="mt-7 space-y-2">
      <div className={cn(row, "hidden break-after-avoid sm:grid")}>
        <span className={cn(head, XS, INK, TONE.yours)}>What we found</span>
        <span />
        <span className={cn(head, XS, INK, TONE.ours)}>So the plan</span>
      </div>
      {FOUND.map((u) => (
        <div key={u.see} className={cn(row, "avoid-break")}>
          <div className={cn("rounded-[var(--doc-r-inset)] px-4 py-3", TONE.yoursLight)}>
            <p className={cn(XS, INK)}>{u.see}</p>
          </div>
          <Arrow className="mx-auto rotate-90 sm:mx-0 sm:rotate-0 sm:self-center" />
          <div className={cn("rounded-[var(--doc-r-inset)] px-4 py-3", TONE.oursLight)}>
            <p className={cn("font-semibold", XS, INK)}>{u.so}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Four steps drawn as a staircase going down, so the order reads before a word does. */
function ApproachStairs() {
  return (
    <div className="avoid-break mt-7">
      {APPROACH.map((s, i) => (
        <div
          key={s.title}
          className="sm:ml-[var(--indent)]"
          style={{ "--indent": `${i * 9}%` } as React.CSSProperties}
        >
          {i > 0 && <Arrow className="my-1 ml-6 h-4 w-4 rotate-90" />}
          <div
            className={cn(
              "flex flex-col gap-1 rounded-[var(--doc-r-inset)] px-5 py-3.5 sm:flex-row sm:items-center sm:gap-5",
              TONE[s.tone],
            )}
          >
            <p className="flex shrink-0 items-baseline gap-3 sm:w-56">
              <span className={cn("font-semibold tabular-nums", XS, TONE_SOFT[s.tone])}>
                {i + 1}
              </span>
              <span className={cn("text-[length:var(--doc-t-lead)] leading-tight font-bold", INK)}>
                {s.title}
              </span>
            </p>
            <p className={cn(XS, TONE_SOFT[s.tone])}>{s.how}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** One folder on the left feeds every page on the right. */
function FactsHub() {
  return (
    <div className="avoid-break mt-7 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.1fr)] sm:items-center">
      <div className={cn("h-full rounded-[var(--doc-r-panel)] p-6", TONE.yours)}>
        <p className={cn(MICRO, BODY)}>Held on a Candy’s Gmail account</p>
        <p className={cn("mt-0.5 font-bold", SM, INK)}>Your shared folder</p>
        <DotList items={FACTS} className="mt-3" />
      </div>
      <div className="flex flex-col items-center gap-1 px-1">
        <Arrow className="rotate-90 sm:rotate-0" />
        <p className={cn("text-center", MICRO, SOFT)}>Copied to</p>
      </div>
      <div className={cn("h-full rounded-[var(--doc-r-panel)] p-6", TONE.ours)}>
        <p className={cn("font-bold", SM, INK)}>Every page</p>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {PAGES.map((p) => (
            <span
              key={p}
              className={cn(
                "rounded-[var(--doc-r-inset)] px-3 py-2 font-semibold",
                XS,
                INK,
                TONE.oursLight,
              )}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The three stages side by side, the first darkest because it comes first. */
function StageColumns() {
  return (
    <div className="avoid-break mt-7 grid gap-2 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)]">
      {STAGES.map((s) => (
        <div key={s.title} className={cn("rounded-[var(--doc-r-panel)] p-5", TONE[s.tone])}>
          <p className={cn(MICRO, TONE_SOFT[s.tone])}>{s.when}</p>
          <p className={cn("mt-0.5 font-bold", SM, INK)}>{s.title}</p>
          <DotList items={s.items} className="mt-3" />
        </div>
      ))}
    </div>
  );
}

/** The three shoots in order, each with where its pictures go first. */
function BatchRows() {
  const row =
    "grid gap-1.5 sm:grid-cols-[11rem_minmax(0,1.5fr)_minmax(0,1fr)] sm:items-stretch sm:gap-2";
  const cell = "rounded-[var(--doc-r-inset)] px-4 py-3";
  return (
    <div className="mt-7 space-y-2">
      <div className={cn(row, "hidden break-after-avoid sm:grid")}>
        <span />
        <span className={cn(cell, "py-2 font-semibold", XS, INK, TONE.ours)}>What we shoot</span>
        <span className={cn(cell, "py-2 font-semibold", XS, INK, "bg-[#f4e5dc]")}>
          Where it goes first
        </span>
      </div>
      {BATCHES.map((b) => (
        <div key={b.title} className={cn(row, "avoid-break")}>
          <div className={cn(cell, "bg-[var(--doc-fill-strong)]")}>
            <p className={cn(MICRO, SOFT)}>
              Shoot {b.n}, {b.when.toLowerCase()}
            </p>
            <p className={cn("mt-0.5 font-bold", XS, INK)}>{b.title}</p>
          </div>
          <div className={cn(cell, TONE.oursLight)}>
            <p className={cn(XS, INK)}>{b.what}</p>
          </div>
          <div className={cn(cell, "bg-[#f4e5dc]")}>
            <p className={cn("font-semibold", XS, INK)}>{b.goes}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Five cards, one for each group of guests. */
function AudienceCards() {
  return (
    <div className="mt-7 grid gap-2 sm:grid-cols-2">
      {AUDIENCES.map((a, i) => (
        <div
          key={a.who}
          className={cn(
            "avoid-break rounded-[var(--doc-r-panel)] bg-[var(--doc-fill-quiet)] p-5",
            i === AUDIENCES.length - 1 && "sm:col-span-2",
          )}
        >
          <p className={cn("font-bold", SM, INK)}>{a.who}</p>
          <p className={cn("mt-1", XS, BODY)}>{a.want}</p>
          <dl className="mt-3 space-y-1">
            <div className={cn("flex gap-2", XS)}>
              <dt className={cn("w-28 shrink-0", SOFT)}>They look on</dt>
              <dd className={cn("font-semibold", INK)}>{a.look}</dd>
            </div>
            <div className={cn("flex gap-2", XS)}>
              <dt className={cn("w-28 shrink-0", SOFT)}>We reach them</dt>
              <dd className={cn("font-semibold", INK)}>{a.when}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}

/** One week of posts, a column a day. The weekend nights are in clay. */
function WeekStrip() {
  return (
    <div className="avoid-break mt-7 grid grid-cols-2 gap-1.5 sm:grid-cols-7">
      {WEEK.map((d) => (
        <div
          key={d.day}
          className={cn(
            "rounded-[var(--doc-r-inset)] px-3 py-3",
            d.accent ? TONE.clay : TONE.oursLight,
          )}
        >
          <p className={cn("font-bold", XS, d.accent ? INK : SOFT)}>{d.day}</p>
          <p className={cn("mt-1 font-semibold", MICRO, INK)}>{d.post}</p>
        </div>
      ))}
    </div>
  );
}

/** The messages, one row each: what, when, to whom. */
function MessageRows() {
  const row = "grid gap-1.5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-2";
  const head = "rounded-[var(--doc-r-inset)] px-4 py-2 font-semibold";
  const cell = "rounded-[var(--doc-r-inset)] px-4 py-3";
  return (
    <div className="mt-7 space-y-2">
      <div className={cn(row, "hidden break-after-avoid sm:grid")}>
        <span className={cn(head, XS, INK, TONE.ours)}>The message</span>
        <span className={cn(head, XS, INK, "bg-[var(--doc-fill-strong)]")}>When</span>
        <span className={cn(head, XS, INK, TONE.yours)}>To whom</span>
      </div>
      {MESSAGES.map((m) => (
        <div key={m.what} className={cn(row, "avoid-break")}>
          <div className={cn(cell, TONE.oursLight)}>
            <p className={cn("font-semibold", XS, INK)}>{m.what}</p>
          </div>
          <div className={cn(cell, "bg-[var(--doc-fill-quiet)]")}>
            <p className={cn(XS, BODY)}>{m.when}</p>
          </div>
          <div className={cn(cell, TONE.yoursLight)}>
            <p className={cn(XS, BODY)}>{m.to}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** You do this, so this follows, otherwise that. One row per item. */
function YouSoRows({
  rows,
  so,
}: {
  rows: { you: string; so: string; otherwise: string }[];
  so: string;
}) {
  const row = "grid gap-1.5 sm:grid-cols-3 sm:gap-2";
  const head = "rounded-[var(--doc-r-inset)] px-4 py-2 font-semibold";
  return (
    <div className="mt-7 space-y-2">
      <div className={cn(row, "hidden break-after-avoid sm:grid")}>
        <span className={cn(head, XS, INK, TONE.yours)}>You</span>
        <span className={cn(head, XS, INK, TONE.ours)}>{so}</span>
        <span className={cn(head, XS, INK, "bg-[#f4e5dc]")}>Otherwise</span>
      </div>
      {rows.map((n) => (
        <div key={n.you} className={cn(row, "avoid-break")}>
          <div className={cn("rounded-[var(--doc-r-inset)] px-4 py-3", TONE.yoursLight)}>
            <p className={cn("font-semibold", XS, INK)}>{n.you}</p>
          </div>
          <div className={cn("rounded-[var(--doc-r-inset)] px-4 py-3", TONE.oursLight)}>
            <p className={cn(XS, INK)}>{n.so}</p>
          </div>
          <div className="rounded-[var(--doc-r-inset)] bg-[#f4e5dc] px-4 py-3">
            <p className={cn(XS, BODY)}>{n.otherwise}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The starting numbers, as large figures. */
function BaselineTiles() {
  return (
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {BASELINE.map((b) => (
        <div key={b.what} className="rounded-[var(--doc-r-inset)] bg-[var(--doc-paper)] px-4 py-4">
          <p
            className={cn("text-[length:var(--doc-t-h2)] leading-none font-bold tabular-nums", INK)}
          >
            {b.value}
          </p>
          <p className={cn("mt-2 font-semibold", XS, INK)}>{b.what}</p>
        </div>
      ))}
    </div>
  );
}

/** The dates in order, one row each, coloured by who carries them. */
function TimelineRows() {
  return (
    <ol className="mt-7 space-y-1.5">
      {TIMELINE.map((t) => (
        <li
          key={t.when + t.what}
          className={cn(
            "avoid-break grid items-center gap-x-4 gap-y-0.5 rounded-[var(--doc-r-inset)] px-5 py-2.5 sm:grid-cols-[9rem_minmax(0,1fr)]",
            STEP_BG[t.who],
          )}
        >
          <span className={cn("font-semibold tabular-nums", XS, STEP_SOFT[t.who])}>{t.when}</span>
          <span className={cn("font-semibold", XS, INK)}>{t.what}</span>
        </li>
      ))}
    </ol>
  );
}

/** How we begin, in order. Who carries each step sits at the end of its row. */
function StartSteps() {
  return (
    <ol className="avoid-break mt-7">
      {START.map((s, i) => {
        const tone = WHO_TONE[s.who];
        return (
          <li key={s.title}>
            {i > 0 && <Arrow className="my-1 ml-6 h-4 w-4 rotate-90" />}
            <div
              className={cn(
                "grid items-center gap-x-4 gap-y-1 rounded-[var(--doc-r-inset)] px-5 py-3.5 sm:grid-cols-[1.5rem_11rem_minmax(0,1fr)_5.5rem]",
                STEP_BG[tone],
              )}
            >
              <span className={cn("font-bold tabular-nums", SM, STEP_SOFT[tone])}>{i + 1}</span>
              <p className={cn("font-bold", SM, INK)}>{s.title}</p>
              <p className={cn(XS, STEP_SOFT[tone])}>{s.detail}</p>
              <span className={cn("font-semibold sm:text-right", MICRO, STEP_SOFT[tone])}>
                {s.who}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Candy's Restaurant and Lounge Bar, Kokrobite: one identity online, real photos, weekly
 * posts and messages that bring guests back. Written from the visibility plan of 16/12/2026
 * (claude.ai/artifact/BWA3fuUXehJV9CvSLmfG3W) after the user met the patron on 14/12/2026.
 *
 * Decisions worth remembering:
 *
 *  - Not a rebrand. The logo and colours stay; we only make every page agree.
 *  - No price yet, by the owner's choice on 16/12/2026. The cover has no price row and there
 *    is no price part. "What happens next" ends on agreeing the fee. Add both when it is set.
 *  - No "We give first" panel (owner, 16/12/2026), as on the Ghana Student Awards proposal.
 *  - Saharabase shoots every photo and video, in three batches, then a shoot every two weeks.
 *  - "People who buy from boat" was read as Bolt Food buyers. They are one of five audiences.
 *  - The view counts in part 7 come from a restaurant page we run. It is not named, since it
 *    is another client's.
 *  - Nothing promises followers, virality or guests. The baseline is our check of 15/12/2026.
 *  - The plan's dates hold only if the patron's answers arrive by 19 December. Part 14 says so.
 */
export function CandysVisibilityProposal({ record }: { record: DocumentRecord }) {
  return (
    <div className="[&_p]:text-pretty">
      <VerifyLine record={record} />
      <Letterhead record={record} />

      {/* ── Cover ───────────────────────────────────────────────── */}
      <Section>
        <Eyebrow>Prepared For</Eyebrow>
        <Heading size="h2" className="mt-3">
          Candy’s Restaurant and Lounge Bar, Kokrobite
        </Heading>

        <div className="mt-6">
          <DetailList>
            <DetailRow
              label="What we are offering"
              value={
                <CoverValue>
                  Wherever people look for Candy’s, they find one name, one number and real photos.
                  Then we post every week and bring guests back.
                </CoverValue>
              }
            />
            <DetailRow
              label="The scope"
              value={
                <CoverValue>
                  <ul className="space-y-1">
                    {SCOPE.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </CoverValue>
              }
            />
            <DetailRow
              label="Your logo and colours"
              value={<CoverValue>They stay as they are.</CoverValue>}
            />
            <DetailRow
              label="The pilot"
              value={<CoverValue>January and February 2027, after a December start.</CoverValue>}
            />
          </DetailList>
        </div>
      </Section>

      {/* ── Opening ─────────────────────────────────────────────── */}
      <Section className="page-start mb-20">
        <Lead>
          Saharabase Technologies is a digital agency in Accra. We build software, websites and
          mobile apps. We also make content and run campaigns.
        </Lead>

        <P className="mt-8">
          When we met on 14 December, you asked us to make Candy’s easy to find online. You also
          asked that it look the same everywhere. This plan shows how we would do it.
        </P>
        <P className="mt-3">
          It is built on our talk, and on a check of every page about Candy’s on 15 December. You
          may already have some of it in hand. Where we got something wrong, tell us.
        </P>

        <p
          className={cn(
            "mt-8 text-[length:var(--doc-t-h3)] leading-[1.3] font-bold tracking-[-0.015em] text-balance",
            INK,
          )}
        >
          Our goal: when someone in Accra or abroad looks for a place by the sea in Kokrobite, they
          find Candy’s. Every page tells them the same thing.
        </p>

        <Panel tone="quiet" className="mt-8">
          <P>
            The pictures in this plan show who does what.{" "}
            <strong>Dark is our work. Light is your part.</strong>
          </P>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <KeyItem tones={["ours", "oursLight"]}>Our work</KeyItem>
            <KeyItem tones={["yours", "yoursLight"]}>Your part</KeyItem>
          </div>
        </Panel>
      </Section>

      {/* 01 What we found */}
      <Part>
        <div className="avoid-break">
          <Head n={1}>What we found online</Head>
          <P className="mt-4">
            We looked at Candy’s the way a stranger would, signed out. Each point shapes the plan.
          </P>
          <Found />
        </div>
        <div className={cn("avoid-break mt-5 rounded-[var(--doc-r-panel)] p-6", TONE.yoursLight)}>
          <p className={cn("font-bold", SM, INK)}>What we would like to know</p>
          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {QUESTIONS.map((q) => (
              <li key={q} className={cn("flex gap-2.5", XS, BODY)}>
                <span className={cn("font-bold", INK)}>?</span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </Part>

      {/* 02 Approach */}
      <Part>
        <div className="avoid-break">
          <Bridge>Those points set our approach.</Bridge>
          <Head n={2}>Our approach</Head>
          <P className="mt-4">
            A guest who cannot find you will not come. So being found comes first. Then looking
            real. Then being seen every week.
          </P>
          <ApproachStairs />
          <Note className="mt-4">
            The fourth step is mostly yours. We write the messages and train the person who replies.
          </Note>
        </div>
      </Part>

      {/* 03 One set of facts */}
      <Part>
        <div className="avoid-break">
          <Bridge>Being found starts with one set of facts.</Bridge>
          <Head n={3}>One set of facts on every page</Head>
          <P className="mt-4">
            Every page shows the same facts, written the same way. They live in one folder that you
            own. We copy from that folder and nothing else.
          </P>
          <FactsHub />
          <Note className="mt-4">
            When something changes, we change the folder first. Every page follows the same day.
          </Note>
        </div>
      </Part>

      {/* 04 Listings */}
      <Part>
        <div className="avoid-break">
          <Bridge>Those facts then go out, stage by stage.</Bridge>
          <Head n={4}>Where Candy’s will be listed</Head>
          <P className="mt-4">
            Stage 1 covers the places people already look. Each new batch of photos then updates
            every listing at once.
          </P>
          <StageColumns />
        </div>

        <Panel tone="quiet" className="avoid-break mt-6">
          <p className={cn("font-bold", SM, INK)}>Your Google listing</p>
          <P className="mt-2">
            Someone already manages it, since Google offers no claim button. We need owner access
            from them first.
          </P>
        </Panel>

        <div className={cn("avoid-break mt-5 rounded-[var(--doc-r-panel)] p-6", TONE.oursLight)}>
          <p className={cn("font-bold", SM, INK)}>The one page website</p>
          <P className="mt-2">Every bio and listing links here.</P>
          <DotList items={SITE} className="mt-3 sm:columns-2 sm:gap-8" />
        </div>
      </Part>

      {/* 05 Photos and video */}
      <Part>
        <div className="avoid-break">
          <Bridge>Every listing needs real pictures. We take them.</Bridge>
          <Head n={5}>Photos and video</Head>
          <P className="mt-4">
            We shoot in three batches. The first fills the listings. The next two feed the posts.
          </P>
          <BatchRows />
          <Note className="mt-4">After the three batches, we hold one shoot every two weeks.</Note>
        </div>

        <div className="avoid-break mt-6 grid gap-3 sm:grid-cols-2">
          <Inset tone="quiet">
            <p className={cn("font-bold", SM, INK)}>Each dish, at its price</p>
            <P className="mt-2">
              The same photo goes to Google, Bolt and the website. So a guest gets the plate they
              saw.
            </P>
          </Inset>
          <Inset tone="quiet">
            <p className={cn("font-bold", SM, INK)}>Nobody filmed without a yes</p>
            <P className="mt-2">Guests sign a short consent card. Staff agree once, in writing.</P>
          </Inset>
        </div>
      </Part>

      {/* 06 Who we talk to */}
      <Part>
        <div className="avoid-break">
          <Bridge>The pictures speak to five groups of guests.</Bridge>
          <Head n={6}>Who we talk to</Head>
          <P className="mt-4">Each group looks in a different place, at a different hour.</P>
        </div>
        <AudienceCards />
      </Part>

      {/* 07 What we post */}
      <Part>
        <div className="avoid-break">
          <Bridge>Each week, we post for all five.</Bridge>
          <Head n={7}>What we post</Head>
          <P className="mt-4">
            Most posts are short videos with a face or a price on screen. On a restaurant page we
            run, a price card reached 28,800 views. A “Happy New Month” greeting reached 185. So
            Candy’s posts no greeting cards.
          </P>
          <WeekStrip />
          <Note className="mt-4">
            Each post goes to TikTok, Instagram and Facebook. Google gets one a week. Your staff
            posts WhatsApp Status daily from the business phone.
          </Note>
        </div>

        <div className="avoid-break mt-6 grid gap-3 sm:grid-cols-2">
          <div className={cn("rounded-[var(--doc-r-panel)] p-6", TONE.oursLight)}>
            <p className={cn("font-bold", SM, INK)}>Every week</p>
            <DotList items={SERIES} className="mt-3" />
          </div>
          <div className={cn("rounded-[var(--doc-r-panel)] p-6", TONE.ours)}>
            <p className={cn("font-bold", SM, INK)}>For visitors from abroad</p>
            <DotList items={ABROAD} className="mt-3" />
            <p className={cn("mt-3", MICRO, SOFT)}>On Instagram, TikTok and TripAdvisor.</p>
          </div>
        </div>

        <Panel tone="quiet" className="avoid-break mt-5">
          <p className={cn("font-bold", SM, INK)}>Live band nights</p>
          <P className="mt-2">
            Thursday, we post the band, the date and the time. On the night, we film short clips.
            The next morning, a clip goes out with next week’s date on screen.
          </P>
        </Panel>
      </Part>

      {/* 08 Card payment */}
      <Part>
        <div className="avoid-break">
          <Bridge>Visitors who come must be able to pay.</Bridge>
          <Head n={8}>Card payment</Head>
          <P className="mt-4">
            Visitors from abroad carry cards, and Kokrobite has few cash machines. A review from
            three years ago says a guest could only pay later.
          </P>
          <Steps steps={CARD} className="mt-7" />
        </div>
        <div className="avoid-break mt-6 grid gap-3 sm:grid-cols-2">
          <Inset tone="quiet">
            <p className={cn("font-bold", SM, INK)}>If you take cards today</p>
            <P className="mt-2">We say so on every page and in every visitor video.</P>
          </Inset>
          <Inset tone="quiet">
            <p className={cn("font-bold", SM, INK)}>If you do not</p>
            <P className="mt-2">
              Get a card machine from your bank before the visitor posts go out.
            </P>
          </Inset>
        </div>
        <Note className="mt-4">
          A MoMo merchant number on every table and bill sends the money to the business account.
        </Note>
      </Part>

      {/* 09 Bringing guests back */}
      <Part>
        <div className="avoid-break">
          <Bridge>A guest who came once can come again.</Bridge>
          <Head n={9}>Bringing guests back with SMS and WhatsApp</Head>
          <P className="mt-4">
            Candy’s builds its own list of guests’ numbers. Every number is given by choice. The law
            requires that. Every message also says how to stop the messages.
          </P>
          <Steps steps={LOOP} className="mt-7" />
        </div>
        <div className="avoid-break">
          <MessageRows />
        </div>
        <div className={cn("avoid-break mt-5 rounded-[var(--doc-r-panel)] p-6", TONE.yours)}>
          <p className={cn("font-bold", SM, INK)}>A real person replies</p>
          <P className="mt-2">
            One person on your staff answers every reply and call within minutes. They stay with it
            until the table is booked. No bot menus. We write them a short guide with sample
            replies.
          </P>
        </div>
        <Note className="mt-4">The list gets no more than one marketing message a week.</Note>
      </Part>

      {/* 10 Reviews */}
      <Part>
        <div className="avoid-break">
          <Bridge>Guests who come back also write reviews.</Bridge>
          <Head n={10}>Reviews</Head>
          <P className="mt-4">
            Visitors from abroad read Google and TripAdvisor before anything else. So every guest is
            asked, and every review gets a reply.
          </P>
          <Steps steps={REVIEW} className="mt-7" />
        </div>
        <Panel tone="quiet" className="avoid-break mt-6">
          <BulletList className="space-y-2">
            <Bullet size="sm">A reply uses the guest’s name and something they mentioned.</Bullet>
            <Bullet size="sm">
              A complaint gets a calm reply that says what changed. For example: “Repellent is now
              on every table at dusk.”
            </Bullet>
            <Bullet size="sm">
              No reward for a review, and no asking only happy guests. Google forbids both, and can
              remove the reviews.
            </Bullet>
          </BulletList>
        </Panel>
      </Part>

      {/* 11 What Candy's fixes */}
      <Part>
        <div className="avoid-break">
          <Bridge>A review is only as good as the visit behind it.</Bridge>
          <Head n={11}>What Candy’s fixes on its side</Head>
          <P className="mt-4">
            Posts bring people in. A poor first visit becomes a review every later guest reads.
            These five fixes come from your own reviews.
          </P>
          <YouSoRows rows={FIXES} so="So" />
        </div>
      </Part>

      {/* 12 Promise */}
      <Part>
        <div className="avoid-break">
          <Bridge>Here is what we can promise, and how we count.</Bridge>
          <Head n={12}>What we can promise</Head>
          <Panel className="mt-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <Inset>
                <p className={cn("font-bold", SM, INK)}>We promise</p>
                <BulletList className="mt-3 space-y-2">
                  {PROMISE.map((p) => (
                    <Bullet key={p} size="sm">
                      {p}
                    </Bullet>
                  ))}
                </BulletList>
              </Inset>
              <Inset tone="quiet">
                <p className={cn("font-bold", SM, INK)}>Nobody can promise</p>
                <BulletList className="mt-3 space-y-2">
                  {CANNOT.map((p) => (
                    <Bullet key={p} size="sm">
                      {p}
                    </Bullet>
                  ))}
                </BulletList>
              </Inset>
            </div>

            <p className={cn("mt-7 font-bold", SM, INK)}>Where we start from, 15 December</p>
            <BaselineTiles />

            <p className={cn("mt-7 font-bold", SM, INK)}>What we count</p>
            <DotList items={MEASURE} className="mt-3" />

            <P className="mt-6">
              Each month we send you one page. It shows what we posted, what it brought in, and what
              changes next month.
            </P>
          </Panel>
        </div>
      </Part>

      {/* 13 What we need */}
      <Part>
        <div className="avoid-break">
          <Bridge>All of this starts with a few things from you.</Bridge>
          <Head n={13}>What we need from you</Head>
          <P className="mt-4">Five things let us start.</P>
          <YouSoRows rows={NEEDS} so="So we" />
        </div>
      </Part>

      {/* 14 Timeline */}
      <Part>
        <div className="avoid-break">
          <Bridge>With those in, the dates run like this.</Bridge>
          <Head n={14}>The timeline</Head>
          <P className="mt-4">
            Boxing Day and New Year’s Eve are Kokrobite’s busiest beach days. So Google and the
            first videos go up before them.
          </P>
          <TimelineRows />
          <Note className="mt-4">
            These dates hold only if your answers and logins reach us by 19 December.
          </Note>
        </div>
      </Part>

      {/* 15 How we start */}
      <Part>
        <div className="avoid-break">
          <Bridge>Here is how we would begin.</Bridge>
          <Head n={15}>How we start working together</Head>
          <P className="mt-4">Five steps, in this order.</P>
          <StartSteps />
        </div>

        <div className={cn("avoid-break mt-6 rounded-[var(--doc-r-panel)] p-6 sm:p-8", TONE.yours)}>
          <p className={cn("text-[length:var(--doc-t-lead)] font-bold", INK)}>
            Why a two month pilot
          </p>
          <P className="mt-3">The pilot shows you how we work, and whether you like the quality.</P>
          <P className="mt-3">
            At the end, we review it together. If both sides want to go on, we agree the terms
            again. If the results are not there, we change the plan.
          </P>
        </div>
      </Part>

      {/* Next steps */}
      <Section avoidBreak>
        <Panel tone="ink">
          <Heading size="h2" className="font-bold">
            What happens next
          </Heading>
          <Steps steps={NEXT} className="mt-6" />
          <P className="mt-6">Questions or changes? Call or write to us any time.</P>
          <dl className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {CONTACTS.map(([label, value]) => (
              <div key={label} className={cn("flex gap-2", XS)}>
                <dt className={SOFT}>{label}</dt>
                <dd className={cn("font-medium", INK)}>{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </Section>

      {/* Sign-off */}
      <Section avoidBreak className="mb-14">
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
