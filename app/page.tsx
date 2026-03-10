"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { books, type Book, type Filter } from "../data/books";
import dynamic from "next/dynamic";

const LeafletAtlasMap = dynamic(
  () => import("../components/LeafletAtlasMap"),
  { ssr: false }
);

type Era = {
  id: string;
  label: string;
  shortLabel?: string;
  range: string;
  description: string;
  regions: string[];
};

type BookPageSection = {
  title: string;
  content?: string;
  list?: string[];
};

type BookSpread = {
  left: BookPageSection[];
  right: BookPageSection[];
};

const regionDisplayLabels: Record<string, string> = {
  rome: "Rome",
  greece: "Greece",
  corinth: "Corinth",
  "asia-minor": "Asia Minor",
  ephesus: "Ephesus",
  patmos: "Patmos",
  antioch: "Antioch",
  galilee: "Galilee",
  nazareth: "Nazareth",
  samaria: "Samaria",
  judea: "Judea",
  jerusalem: "Jerusalem",
  bethlehem: "Bethlehem",
  canaan: "Canaan",
  israel: "Israel",
  judah: "Judah",
  philistia: "Philistia",
  sinai: "Sinai",
  egypt: "Egypt",
  wilderness: "Wilderness",
  moab: "Moab",
  mesopotamia: "Mesopotamia",
  babylon: "Babylon",
  persia: "Persia",
  ararat: "Ararat",
  alexandria: "Alexandria",
  seleucid: "Seleucid Realm",
};

const eras: Era[] = [
  {
    id: "primeval-patriarchal",
    label: "Primeval & Patriarchal",
    shortLabel: "Primeval",
    range: "Creation–1800 BC",
    description:
      "Creation, Eden, flood traditions, Babel, and the patriarchs moving through Mesopotamia, Canaan, and Egypt.",
    regions: ["mesopotamia", "canaan", "egypt", "ararat"],
  },
  {
    id: "exodus-conquest",
    label: "Exodus & Conquest",
    shortLabel: "Exodus",
    range: "1800–1200 BC",
    description:
      "Israel in Egypt, Sinai, wilderness wandering, and entrance into the promised land.",
    regions: ["egypt", "sinai", "wilderness", "canaan", "moab"],
  },
  {
    id: "judges-monarchy",
    label: "Judges & Monarchy",
    shortLabel: "Monarchy",
    range: "1200–586 BC",
    description:
      "Settlement in the land, judges, united monarchy, divided kingdoms, temple worship, and prophetic confrontation.",
    regions: ["jerusalem", "samaria", "judah", "israel", "philistia", "canaan"],
  },
  {
    id: "exile-restoration",
    label: "Exile & Restoration",
    shortLabel: "Exile",
    range: "586–400 BC",
    description:
      "Babylonian exile, prophetic hope, Persian restoration, rebuilding of temple and walls, renewed covenant identity.",
    regions: ["babylon", "jerusalem", "judah", "persia"],
  },
  {
    id: "intertestamental",
    label: "Intertestamental",
    shortLabel: "Intertest.",
    range: "400–1 BC",
    description:
      "Jewish life under Persian, Greek, and Seleucid influence, including wisdom traditions and the Maccabean struggle.",
    regions: ["judea", "alexandria", "seleucid", "jerusalem"],
  },
  {
    id: "gospels",
    label: "Life of Christ",
    shortLabel: "Christ",
    range: "c. 4 BC–AD 33",
    description:
      "The ministry of Christ across Galilee, Judea, Samaria, Jerusalem, and surrounding regions.",
    regions: ["galilee", "nazareth", "bethlehem", "jerusalem", "judea", "samaria"],
  },
  {
    id: "apostolic",
    label: "Apostolic Church",
    shortLabel: "Apostolic",
    range: "AD 33–100",
    description:
      "Pentecost, missionary expansion, apostolic letters, and the spread of the Gospel through the Mediterranean world.",
    regions: ["jerusalem", "antioch", "ephesus", "corinth", "rome", "patmos", "asia-minor"],
  },
];


function canonLabels(book: Book) {
  const labels: string[] = [];
  if (book.protestant) labels.push("Protestant");
  if (book.catholic) labels.push("Roman Catholic");
  if (book.orthodox) labels.push("Eastern Orthodox");
  return labels;
}

function TagList({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-[#b79d78] bg-[#efe2ca] px-3 py-1 text-sm text-[#493628]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function PageSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-6 last:mb-0">
      <h3 className="text-xl font-semibold tracking-[0.04em] text-[#2d2116] md:text-2xl">
        {title}
      </h3>
      <div className="mt-3 text-sm leading-7 text-[#564635] md:text-base">
        {children}
      </div>
    </section>
  );
}

function groupBooksBySection(items: Book[]) {
  const order = [
    "Pentateuch",
    "Historical",
    "Wisdom",
    "Prophets",
    "Gospels",
    "Epistles",
    "Apocalypse",
  ];

  return order
    .map((section) => ({
      section,
      books: items.filter((book) => book.section === section),
    }))
    .filter((group) => group.books.length > 0);
}

function getShelves(items: Book[]) {
  const shelf1Sections = new Set(["Pentateuch", "Historical"]);
  const shelf2Sections = new Set(["Wisdom", "Prophets"]);
  const shelf3Sections = new Set(["Gospels", "Epistles", "Apocalypse"]);

  return {
    shelf1: items.filter((book) => shelf1Sections.has(book.section)),
    shelf2: items.filter((book) => shelf2Sections.has(book.section)),
    shelf3: items.filter((book) => shelf3Sections.has(book.section)),
  };
}

function getEraIndexForBook(book: Book) {
  if (book.section === "Pentateuch") {
    if (book.title === "Genesis") return 0;
    return 1;
  }

  if (book.section === "Historical") {
    const exileRestorationBooks = new Set([
      "Ezra",
      "Nehemiah",
      "1 Chronicles",
      "2 Chronicles",
      "Esther",
      "Baruch",
    ]);

    const intertestamentalBooks = new Set([
      "Tobit",
      "Judith",
      "1 Maccabees",
      "2 Maccabees",
      "3 Maccabees",
    ]);

    if (intertestamentalBooks.has(book.title)) return 4;
    if (exileRestorationBooks.has(book.title)) return 3;
    return 2;
  }

  if (book.section === "Wisdom") {
    if (book.title === "Wisdom" || book.title === "Sirach") return 4;
    return 2;
  }

  if (book.section === "Prophets") {
    const exileBooks = new Set([
      "Jeremiah",
      "Lamentations",
      "Ezekiel",
      "Daniel",
      "Haggai",
      "Zechariah",
      "Malachi",
      "Baruch",
    ]);

    if (exileBooks.has(book.title)) return 3;
    return 2;
  }

  if (book.section === "Gospels") return 5;
  if (book.title === "Acts") return 6;
  if (book.section === "Epistles" || book.section === "Apocalypse") return 6;

  return 2;
}

function getBookRegions(book: Book): string[] {
  const title = book.title;

  const specific: Record<string, string[]> = {
    Genesis: ["mesopotamia", "canaan", "egypt", "ararat"],
    Exodus: ["egypt", "sinai", "wilderness"],
    Leviticus: ["sinai", "wilderness"],
    Numbers: ["wilderness", "moab", "sinai"],
    Deuteronomy: ["moab", "wilderness"],
    Joshua: ["canaan", "jerusalem"],
    Judges: ["israel", "judah", "philistia"],
    Ruth: ["judah", "bethlehem"],
    "1 Samuel": ["israel", "judah", "philistia", "jerusalem"],
    "2 Samuel": ["jerusalem", "judah", "israel"],
    "1 Kings": ["jerusalem", "samaria", "israel", "judah"],
    "2 Kings": ["jerusalem", "samaria", "judah", "babylon"],
    "1 Chronicles": ["jerusalem", "judah"],
    "2 Chronicles": ["jerusalem", "judah", "babylon"],
    Ezra: ["babylon", "persia", "jerusalem"],
    Nehemiah: ["persia", "jerusalem"],
    Esther: ["persia"],
    Job: ["mesopotamia"],
    Psalms: ["jerusalem", "judah"],
    Proverbs: ["jerusalem", "judah"],
    Ecclesiastes: ["jerusalem"],
    "Song of Solomon": ["jerusalem", "judah"],
    Isaiah: ["jerusalem", "judah"],
    Jeremiah: ["jerusalem", "judah", "egypt", "babylon"],
    Lamentations: ["jerusalem", "judah"],
    Ezekiel: ["babylon"],
    Daniel: ["babylon", "persia"],
    Hosea: ["israel", "samaria"],
    Joel: ["judah", "jerusalem"],
    Amos: ["israel", "judah", "samaria"],
    Obadiah: ["judah"],
    Jonah: ["israel", "mesopotamia"],
    Micah: ["judah", "samaria", "bethlehem"],
    Nahum: ["mesopotamia"],
    Habakkuk: ["judah", "babylon"],
    Zephaniah: ["judah", "jerusalem"],
    Haggai: ["jerusalem"],
    Zechariah: ["jerusalem"],
    Malachi: ["jerusalem", "judah"],
    Matthew: ["bethlehem", "nazareth", "galilee", "judea", "jerusalem"],
    Mark: ["galilee", "judea", "jerusalem"],
    Luke: ["galilee", "judea", "jerusalem", "bethlehem", "nazareth"],
    John: ["galilee", "judea", "jerusalem", "ephesus"],
    Acts: ["jerusalem", "antioch", "asia-minor", "ephesus", "corinth", "rome"],
    Romans: ["rome", "corinth"],
    "1 Corinthians": ["corinth", "ephesus"],
    "2 Corinthians": ["corinth", "greece"],
    Galatians: ["asia-minor", "antioch"],
    Ephesians: ["ephesus", "asia-minor"],
    Philippians: ["greece", "rome"],
    Colossians: ["asia-minor", "ephesus"],
    "1 Thessalonians": ["greece", "corinth"],
    "2 Thessalonians": ["greece", "corinth"],
    "1 Timothy": ["ephesus", "asia-minor"],
    "2 Timothy": ["rome", "ephesus"],
    Titus: ["greece"],
    Philemon: ["asia-minor"],
    Hebrews: ["jerusalem", "rome"],
    James: ["jerusalem"],
    "1 Peter": ["rome", "asia-minor"],
    "2 Peter": ["rome", "asia-minor"],
    "1 John": ["ephesus", "asia-minor"],
    "2 John": ["ephesus", "asia-minor"],
    "3 John": ["ephesus", "asia-minor"],
    Jude: ["jerusalem"],
    Revelation: ["patmos", "asia-minor"],
    Tobit: ["mesopotamia"],
    Judith: ["judea", "jerusalem"],
    Wisdom: ["alexandria"],
    Sirach: ["jerusalem"],
    Baruch: ["babylon", "jerusalem"],
    "1 Maccabees": ["judea", "jerusalem", "seleucid"],
    "2 Maccabees": ["judea", "jerusalem", "seleucid"],
    "3 Maccabees": ["alexandria", "egypt"],
  };

  if (specific[title]) return specific[title];

  if (book.section === "Gospels") return ["galilee", "judea", "jerusalem"];
  if (book.section === "Epistles") return ["asia-minor", "rome"];
  if (book.section === "Prophets") return ["judah", "jerusalem"];
  if (book.section === "Historical") return ["canaan", "jerusalem"];
  return [];
}

function OrnamentedSpine({
  book,
  onClick,
  active,
  dimmed,
}: {
  book: Book;
  onClick: () => void;
  active?: boolean;
  dimmed?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={book.title}
      className={`group relative flex shrink-0 items-end outline-none transition-all duration-300 ${
        active
          ? "-translate-y-5 scale-[1.06]"
          : dimmed
          ? "opacity-40"
          : "hover:-translate-y-3 hover:scale-[1.04]"
      }`}
    >
      <div
        className={`relative flex ${book.height} ${book.width} items-center justify-center rounded-t-md border ${book.border} ${book.spine} px-1 shadow-[3px_6px_14px_rgba(56,40,22,0.34)] transition-all duration-300 group-hover:shadow-[6px_14px_28px_rgba(56,40,22,0.46)]`}
      >
        <div className="absolute bottom-0 left-0 right-0 h-2 rounded-t-sm bg-white/5" />
        <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[#dbc791]/30" />
        <div className="absolute right-[3px] top-2 bottom-2 w-px bg-[#24170f]/20" />

        <div className="absolute left-1/2 top-[10%] -translate-x-1/2 text-[11px] text-[#ead8ae] opacity-95">
          {book.symbol}
        </div>

        <div
          className={`absolute left-2 right-2 top-[23%] h-[2px] rounded-full ${book.accent} opacity-75`}
        />
        <div
          className={`absolute left-2 right-2 bottom-[21%] h-[2px] rounded-full ${book.accent} opacity-75`}
        />

        <span
          className={`rotate-180 text-center text-[13px] font-semibold tracking-[0.04em] [writing-mode:vertical-rl] ${book.text}`}
        >
          {book.title}
        </span>
      </div>
    </button>
  );
}

function ShelfRow({
  groups,
  onSelect,
  selectedBook,
}: {
  groups: ReturnType<typeof groupBooksBySection>;
  onSelect: (book: Book) => void;
  selectedBook: Book | null;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 bottom-0 h-5 rounded-sm bg-[linear-gradient(to_bottom,#7f5a37,#5f3f24)] shadow-[0_8px_14px_rgba(45,28,14,0.35)]" />
      <div className="absolute inset-x-1 bottom-4 h-[3px] bg-[#d0ae7f]/45" />

      <div className="relative z-10 flex min-h-[220px] items-end gap-6 overflow-x-auto px-3 pb-5 pt-2">
        {groups.map((group) => (
          <div key={group.section} className="flex shrink-0 items-end gap-2">
            {group.books.map((book) => {
              const active = selectedBook?.title === book.title;
              const dimmed = !!selectedBook && !active;

              return (
                <OrnamentedSpine
                  key={book.title}
                  book={book}
                  onClick={() => onSelect(book)}
                  active={active}
                  dimmed={dimmed}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function OpenBookModal({
  book,
  isOpen,
  onClose,
}: {
  book: Book;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [spread, setSpread] = useState(0);

  useEffect(() => {
    setSpread(0);
  }, [book.title]);

  const spreads: BookSpread[] = [
    {
      left: [
        { title: "Traditional Author", content: book.traditionalAuthor },
        { title: "Authorship Notes", content: book.authorshipNotes },
        { title: "Date Written", content: book.dateWritten },
        { title: "Dating Notes", content: book.datingNotes },
      ],
      right: [
        { title: "Place Written", content: book.placeWritten },
        { title: "Historical Setting", content: book.setting },
        { title: "Audience", content: book.audience },
        { title: "Purpose", content: book.purpose },
      ],
    },
    {
      left: [
        { title: "Summary", content: book.summary },
        { title: "Historical Context", content: book.historicalContext },
      ],
      right: [
        { title: "Structure", list: book.structure },
        { title: "Key Doctrines", list: book.keyDoctrines },
        { title: "Key Themes", list: book.keyThemes },
      ],
    },
    {
      left: [
        { title: "Major Figures", list: book.majorFigures },
        { title: "Key Passages", list: book.keyPassages },
        { title: "Canonical Importance", content: book.canonicalImportance },
      ],
      right: [
        { title: "Interpretive Notes", content: book.interpretiveNotes },
        { title: "Liturgical Use", content: book.liturgicalUse },
        { title: "Related Books", list: book.relatedBooks },
      ],
    },
  ];

  const currentSpread = spreads[spread];

  return (
    <div
      className={`absolute inset-0 z-40 flex items-center justify-center bg-[rgba(34,24,16,0.20)] p-4 backdrop-blur-[2px] transition-all duration-300 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <button
        aria-label="Close selected book"
        className="absolute inset-0"
        onClick={onClose}
      />

      <div
        className={`relative z-10 w-full max-w-6xl transition-all duration-300 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 scale-[0.96] opacity-0"
        }`}
      >
        <div className="mb-3 flex items-center justify-between px-2">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#f0e2c7]">
              Canon Entry
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
              {book.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full border border-[#d7c4a0] bg-[#f2e4cb] px-4 py-2 text-sm text-[#493628] transition hover:bg-[#ead9bb]"
          >
            ✕ Close
          </button>
        </div>

        <div className="relative grid max-h-[82vh] grid-cols-1 overflow-hidden rounded-[28px] border border-[#b8a383] bg-[#f5ebd9] shadow-[0_28px_70px_rgba(33,22,12,0.38)] md:grid-cols-2">
          <div className="absolute left-1/2 top-0 hidden h-full w-[10px] -translate-x-1/2 bg-[linear-gradient(to_right,#b89a73,#8d6e49,#c8ad88)] shadow-[inset_0_0_8px_rgba(40,25,15,0.35)] md:block" />
          <div className="absolute inset-x-0 top-0 h-8 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.14),transparent)]" />

          <div className="flex h-[41vh] min-h-[520px] flex-col overflow-y-auto bg-[linear-gradient(to_right,#efe1c6,#f7eddc)] px-6 py-8 md:px-8">
            <div>
              {currentSpread.left.map((section) => {
                if (!section.content && !section.list?.length) return null;

                return (
                  <PageSection key={section.title} title={section.title}>
                    {section.content && <p>{section.content}</p>}
                    {section.list && <TagList items={section.list} />}
                  </PageSection>
                );
              })}
            </div>
          </div>

          <div className="flex h-[41vh] min-h-[520px] flex-col overflow-y-auto bg-[linear-gradient(to_left,#efe1c6,#f8efdf)] px-6 py-8 md:px-8">
            <div>
              {currentSpread.right.map((section) => {
                if (!section.content && !section.list?.length) return null;

                return (
                  <PageSection key={section.title} title={section.title}>
                    {section.content && <p>{section.content}</p>}
                    {section.list && <TagList items={section.list} />}
                  </PageSection>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between px-2">
          <button
            onClick={() => setSpread((prev) => Math.max(0, prev - 1))}
            disabled={spread === 0}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              spread === 0
                ? "cursor-not-allowed border-[#a59379] bg-[#d9ccb6] text-[#7a6a59] opacity-70"
                : "border-[#d7c4a0] bg-[#f2e4cb] text-[#493628] hover:bg-[#ead9bb]"
            }`}
          >
            ← Previous
          </button>

          <div className="text-center text-sm text-[#f0e2c7]">
            Pages {spread * 2 + 1}–{spread * 2 + 2}
          </div>

          <button
            onClick={() =>
              setSpread((prev) => Math.min(spreads.length - 1, prev + 1))
            }
            disabled={spread === spreads.length - 1}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              spread === spreads.length - 1
                ? "cursor-not-allowed border-[#a59379] bg-[#d9ccb6] text-[#7a6a59] opacity-70"
                : "border-[#d7c4a0] bg-[#f2e4cb] text-[#493628] hover:bg-[#ead9bb]"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [modalBook, setModalBook] = useState<Book | null>(null);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [eraIndex, setEraIndex] = useState(2);
  const atlasSectionRef = useRef<HTMLDivElement | null>(null);

  const filteredBooks = useMemo(() => {
    if (filter === "all") return books;
    return books.filter((book) => book[filter]);
  }, [filter]);

  const { shelf1, shelf2, shelf3 } = useMemo(
    () => getShelves(filteredBooks),
    [filteredBooks]
  );

  const groupedShelf1 = useMemo(() => groupBooksBySection(shelf1), [shelf1]);
  const groupedShelf2 = useMemo(() => groupBooksBySection(shelf2), [shelf2]);
  const groupedShelf3 = useMemo(() => groupBooksBySection(shelf3), [shelf3]);

  const currentEra = eras[eraIndex];
  const activeBookRegions = selectedBook ? getBookRegions(selectedBook) : [];

  function closeBookModal() {
    setIsBookOpen(false);
    setSelectedBook(null);

    window.setTimeout(() => {
      setModalBook(null);
    }, 280);
  }

  function handleSelect(book: Book) {
  const sameBookOpen = selectedBook?.title === book.title && isBookOpen;

  if (sameBookOpen) {
    closeBookModal();
    return;
  }

  setSelectedBook(book);
  setModalBook(book);
  setEraIndex(getEraIndexForBook(book));

  window.setTimeout(() => {
    atlasSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 80);

  window.setTimeout(() => {
    setIsBookOpen(true);
  }, 10);
}

  useEffect(() => {
    if (!modalBook) return;
    setIsBookOpen(true);
  }, [modalBook]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f8f1e4,#e8dbc5_45%,#d8c4a5_100%)] px-4 py-5 md:px-8">
      <section className="mx-auto flex min-h-[95vh] max-w-7xl flex-col overflow-hidden rounded-[28px] border border-[#9f8b6b] bg-[#f3ead8]/95 shadow-[0_22px_60px_rgba(58,42,24,0.18)]">
        <div className="border-b border-[#b8a383] bg-[linear-gradient(to_bottom,#f6efdf,#e7d9c1)] px-6 py-5 md:px-8">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.38em] text-[#6d5942]">
              Canon • Geography • Theology
            </p>

            <div className="mt-3 flex items-center justify-center gap-3 text-[#8a7558]">
              <div className="h-px w-20 bg-[#b79e76]" />
              <span className="text-sm">✦</span>
              <div className="h-px w-20 bg-[#b79e76]" />
            </div>

            <h1 className="mt-4 text-5xl font-semibold tracking-[0.14em] text-[#2d2015] md:text-7xl">
              Sacra Scriptura
            </h1>

            <p className="mx-auto mt-4 max-w-4xl text-lg leading-8 text-[#5b4a39]">
              An interactive atlas of the Protestant, Roman Catholic, and
              Eastern Orthodox biblical canons
            </p>
          </div>
        </div>

        <div
          ref={atlasSectionRef}
          className="border-b border-[#b8a383] bg-[linear-gradient(to_bottom,#e4d6bf,#d7c5a6)] px-5 py-5 md:px-8 md:py-6"
        >
          <div className="mb-4">
            <h2 className="text-3xl font-semibold text-[#2f2418]">Map View</h2>
            <p className="mt-1 text-lg text-[#5b4a39]">
              Interactive atlas synced to biblical period and selected book
            </p>
          </div>

          <LeafletAtlasMap
            selectedBookTitle={selectedBook?.title ?? null}
            eraId={currentEra.id}
          />

          <div className="mt-5 rounded-[20px] border border-[#af9875] bg-[#f5ebd9]/90 p-4 shadow-[0_10px_24px_rgba(70,48,26,0.10)] md:p-5">
            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#7b654f]">
                  Active Period
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[#3c2e21]">
                  {currentEra.label}
                </h3>
                <p className="mt-1 text-[#6b5844]">{currentEra.range}</p>
                <p className="mt-4 text-sm leading-7 text-[#564635]">
                  {currentEra.description}
                </p>

                <div className="mt-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#7b654f]">
                    Era Focus Regions
                  </p>
                  <TagList
                    items={currentEra.regions.map((id) => regionDisplayLabels[id] ?? id)}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#bda17d] bg-[#f8efdf]/85 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-[#7b654f]">
                  Timeline Controls
                </p>

                <div className="mt-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-[#4f4031]">
                      Biblical Timeline
                    </span>
                    <span className="text-sm text-[#6a5848]">
                      {currentEra.range}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={eras.length - 1}
                    step={1}
                    value={eraIndex}
                    onChange={(e) => setEraIndex(Number(e.target.value))}
                    className="w-full accent-[#6f4c32]"
                  />

                  <div className="grid grid-cols-2 gap-2 text-center text-xs text-[#6d5942] md:grid-cols-4 xl:grid-cols-7">
                    {eras.map((era, index) => (
                      <button
                        key={era.id}
                        onClick={() => setEraIndex(index)}
                        className={`rounded-lg border px-2 py-2 transition ${
                          eraIndex === index
                            ? "border-[#7f5a37] bg-[#e9dac1] text-[#3f3024]"
                            : "border-transparent bg-transparent text-[#7b654f] hover:bg-[#eee1ca]"
                        }`}
                      >
                        {era.shortLabel ?? era.label}
                      </button>
                    ))}
                  </div>

                  {selectedBook ? (
                    <div className="rounded-xl border border-[#c4aa85] bg-[#f3e8d5] px-3 py-3 text-sm text-[#4d3c2e]">
                      <span className="font-semibold">{selectedBook.title}</span>{" "}
                      synced the map to this period.
                      {activeBookRegions.length > 0 && (
                        <>
                          <div className="mt-3 text-xs uppercase tracking-[0.2em] text-[#7b654f]">
                            Book Focus Regions
                          </div>
                          <TagList
                            items={activeBookRegions.map((id) => regionDisplayLabels[id] ?? id)}
                          />
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#c4aa85] bg-[#f3e8d5] px-3 py-3 text-sm text-[#4d3c2e]">
                      Select a book from the shelf to sync the timeline and map.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-1 flex-col bg-[linear-gradient(to_bottom,#efe5d3,#e2d2b6)] px-5 py-5 md:px-8 md:py-6">
          <div className="mb-4 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-semibold text-[#2f2418]">
                Bookshelf
              </h2>
              <p className="text-lg text-[#5b4a39]">
                Explore the biblical canon
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["all", "protestant", "catholic", "orthodox"] as Filter[]).map(
                (value) => {
                  const label =
                    value === "all"
                      ? "All"
                      : value === "protestant"
                      ? "Protestant"
                      : value === "catholic"
                      ? "Roman Catholic"
                      : "Eastern Orthodox";

                  return (
                    <button
                      key={value}
                      onClick={() => {
                        setFilter(value);
                        closeBookModal();
                      }}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        filter === value
                          ? "border-[#4a3521] bg-[#4a3521] text-white"
                          : "border-[#b79d78] bg-[#efe5d2] text-[#4a3521] hover:bg-[#e9dcc6]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="relative rounded-[24px] border border-[#a88d66] bg-[linear-gradient(to_bottom,#8a6440,#6b472b)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_28px_rgba(51,34,19,0.22)]">
            <div className="absolute inset-y-0 left-3 w-3 rounded-full bg-[linear-gradient(to_right,#59371d,#8f6841)] opacity-80" />
            <div className="absolute inset-y-0 right-3 w-3 rounded-full bg-[linear-gradient(to_left,#59371d,#8f6841)] opacity-80" />

            <ShelfRow
              groups={groupedShelf1}
              onSelect={handleSelect}
              selectedBook={selectedBook}
            />

            <div className="my-5 h-[10px] rounded-full bg-[#5c3d24]/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)]" />

            <ShelfRow
              groups={groupedShelf2}
              onSelect={handleSelect}
              selectedBook={selectedBook}
            />

            <div className="my-5 h-[10px] rounded-full bg-[#5c3d24]/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)]" />

            <ShelfRow
              groups={groupedShelf3}
              onSelect={handleSelect}
              selectedBook={selectedBook}
            />

            {modalBook && (
              <OpenBookModal
                book={modalBook}
                isOpen={isBookOpen}
                onClose={closeBookModal}
              />
            )}
          </div>
        </div>

        <div className="border-t border-[#b8a383] bg-[#e3d4bb] px-6 py-3 text-center">
          <p className="text-[#5e4a38]">© Joshua Fischer 2026</p>
        </div>
      </section>
    </main>
  );
}