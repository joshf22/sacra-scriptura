"use client";

import { useEffect, useMemo, useState } from "react";

type Filter = "all" | "protestant" | "catholic" | "orthodox";

type Book = {
  title: string;
  protestant: boolean;
  catholic: boolean;
  orthodox: boolean;
  height: string;
  width: string;
  spine: string;
  border: string;
  text: string;
  accent: string;
  symbol: string;
  category: string;
  section: string;
  traditionalAuthor: string;
  dateWritten: string;
  placeWritten: string;
  audience: string;
  summary: string;
  historicalContext: string;
  keyDoctrines: string[];
  keyThemes: string[];
  majorFigures: string[];
};

const books: Book[] = [
  {
    title: "Genesis",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-52",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#5f4632,#4c3525,#3d291d)]",
    border: "border-[#2e1f15]",
    text: "text-[#ead8ae]",
    accent: "bg-[#b79558]",
    symbol: "✦",
    category: "Pentateuch",
    section: "Pentateuch",
    traditionalAuthor: "Moses",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    audience: "Israel",
    summary:
      "Genesis recounts creation, the fall, the flood, the nations, and the patriarchal history of Abraham, Isaac, Jacob, and Joseph.",
    historicalContext:
      "Genesis lays the foundation of biblical history by establishing the origin of the world, humanity, sin, covenant, and the chosen family through whom God would form Israel.",
    keyDoctrines: ["Creation", "Fall", "Covenant", "Election"],
    keyThemes: ["Beginnings", "Promise", "Blessing", "Genealogy"],
    majorFigures: ["Adam", "Noah", "Abraham", "Isaac", "Jacob", "Joseph"],
  },
  {
    title: "Exodus",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-48",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#6b4d37,#553a27,#432d1f)]",
    border: "border-[#312115]",
    text: "text-[#ead8ae]",
    accent: "bg-[#b79558]",
    symbol: "✦",
    category: "Pentateuch",
    section: "Pentateuch",
    traditionalAuthor: "Moses",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    audience: "Israel",
    summary:
      "Exodus tells of Israel’s deliverance from Egypt, the covenant at Sinai, the giving of the law, and the construction of the tabernacle.",
    historicalContext:
      "Exodus is central to Israel’s identity, presenting redemption, covenant, worship, and divine presence as the framework of God’s relationship with His people.",
    keyDoctrines: ["Redemption", "Law", "Covenant", "Worship"],
    keyThemes: ["Deliverance", "Holiness", "Obedience", "Presence of God"],
    majorFigures: ["Moses", "Aaron", "Pharaoh", "Miriam"],
  },
  {
    title: "Psalms",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-56",
    width: "w-18",
    spine: "bg-[linear-gradient(to_bottom,#5a4032,#473126,#39261d)]",
    border: "border-[#2d1e15]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#7d4040]",
    symbol: "❖",
    category: "Wisdom",
    section: "Wisdom",
    traditionalAuthor: "Primarily David, with other inspired contributors",
    dateWritten:
      "Collected across multiple centuries, traditionally rooted in the monarchy",
    placeWritten: "Israel, especially Jerusalem and related worship settings",
    audience: "The people of God in worship",
    summary:
      "Psalms is the inspired hymnbook and prayer book of Scripture, expressing praise, lament, repentance, thanksgiving, wisdom, and messianic hope.",
    historicalContext:
      "The Psalter arose out of Israel’s worship life and became central in temple praise, later remaining foundational in Jewish and Christian devotion.",
    keyDoctrines: ["Worship", "Kingship", "Repentance", "Messianic Hope"],
    keyThemes: ["Praise", "Lament", "Trust", "Deliverance"],
    majorFigures: ["David", "Asaph", "Sons of Korah", "Solomon"],
  },
  {
    title: "Matthew",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-48",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#603f33,#4d3026,#40261d)]",
    border: "border-[#2f1f16]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#8d3131]",
    symbol: "✠",
    category: "Gospels",
    section: "Gospels",
    traditionalAuthor: "Matthew the Apostle",
    dateWritten: "Traditionally placed in the first century AD",
    placeWritten:
      "Traditionally uncertain; often associated with a Jewish-Christian setting",
    audience:
      "Especially Jewish Christians, though intended for the whole Church",
    summary:
      "Matthew presents Jesus Christ as the promised Messiah, the Son of David, and the fulfillment of the Law and the Prophets.",
    historicalContext:
      "Matthew emphasizes continuity between the Old Testament and Christ, repeatedly highlighting fulfilled prophecy and the kingdom of heaven.",
    keyDoctrines: [
      "Messiahship of Christ",
      "Kingdom of Heaven",
      "Fulfillment",
      "Discipleship",
    ],
    keyThemes: ["Fulfillment", "Teaching", "Kingship", "Judgment"],
    majorFigures: ["Jesus", "John the Baptist", "Peter", "Joseph", "Mary"],
  },
  {
    title: "Tobit",
    protestant: false,
    catholic: true,
    orthodox: true,
    height: "h-44",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#7a5538,#65452d,#563822)]",
    border: "border-[#3a2818]",
    text: "text-[#edd9ad]",
    accent: "bg-[#8a6a31]",
    symbol: "◆",
    category: "Historical",
    section: "Historical",
    traditionalAuthor:
      "Traditionally associated with Tobit / Tobiah narrative tradition",
    dateWritten: "Traditionally ancient; exact date uncertain",
    placeWritten: "Associated with the Assyrian exile setting",
    audience: "The covenant people in dispersion",
    summary:
      "Tobit recounts a story of faithfulness, almsgiving, prayer, angelic help, and divine providence among Israelites living in exile.",
    historicalContext:
      "The book reflects the piety of God’s people in exile and emphasizes fidelity, mercy, marriage, and trust in divine guidance.",
    keyDoctrines: ["Providence", "Prayer", "Almsgiving", "Angelology"],
    keyThemes: ["Faithfulness", "Mercy", "Family", "Exile"],
    majorFigures: ["Tobit", "Tobiah", "Sarah", "Raphael"],
  },
  {
    title: "Judith",
    protestant: false,
    catholic: true,
    orthodox: true,
    height: "h-48",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#845a3b,#6b4930,#593a25)]",
    border: "border-[#3b2818]",
    text: "text-[#edd9ad]",
    accent: "bg-[#8a6a31]",
    symbol: "◆",
    category: "Historical",
    section: "Historical",
    traditionalAuthor: "Traditional authorship uncertain",
    dateWritten: "Traditionally ancient; exact date uncertain",
    placeWritten: "Jewish setting under foreign oppression",
    audience: "The covenant people facing oppression",
    summary:
      "Judith tells of a devout and courageous woman through whom God delivers His people from a powerful enemy.",
    historicalContext:
      "The book highlights fidelity, courage, and the sovereignty of God in preserving His people through unexpected means.",
    keyDoctrines: ["Providence", "Deliverance", "Faithfulness"],
    keyThemes: ["Courage", "Piety", "Victory", "Divine Help"],
    majorFigures: ["Judith", "Holofernes"],
  },
  {
    title: "3 Macc",
    protestant: false,
    catholic: false,
    orthodox: true,
    height: "h-46",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#6f4030,#5a3427,#4b2a20)]",
    border: "border-[#331d15]",
    text: "text-[#f0dcaf]",
    accent: "bg-[#47686a]",
    symbol: "▲",
    category: "Historical",
    section: "Historical",
    traditionalAuthor: "Traditional authorship uncertain",
    dateWritten: "Ancient Jewish composition; exact date uncertain",
    placeWritten: "Associated with Hellenistic Jewish context, likely Egypt",
    audience: "Jews under foreign rule",
    summary:
      "3 Maccabees narrates a deliverance of the Jewish people under persecution and emphasizes God’s preservation of His covenant people.",
    historicalContext:
      "The book reflects the trials of Jews living under Hellenistic power and highlights divine intervention in times of crisis.",
    keyDoctrines: ["Providence", "Deliverance", "Judgment"],
    keyThemes: ["Persecution", "Preservation", "Covenant Identity"],
    majorFigures: ["Ptolemy", "The Jewish people"],
  },
];

function canonLabels(book: Book) {
  const labels = [];
  if (book.protestant) labels.push("Protestant");
  if (book.catholic) labels.push("Roman Catholic");
  if (book.orthodox) labels.push("Eastern Orthodox");
  return labels;
}

function TagList({ items }: { items: string[] }) {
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
    <div>
      <h3 className="font-title text-2xl font-semibold tracking-[0.04em] text-[#2d2116]">
        {title}
      </h3>
      <div className="book-page-text mt-3 text-lg leading-8 text-[#564635]">
        {children}
      </div>
    </div>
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

  const groups = order
    .map((section) => ({
      section,
      books: items.filter((book) => book.section === section),
    }))
    .filter((group) => group.books.length > 0);

  return groups;
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [openingBook, setOpeningBook] = useState<Book | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const filteredBooks = useMemo(() => {
    if (filter === "all") return books;
    return books.filter((book) => book[filter]);
  }, [filter]);

  const groupedBooks = useMemo(() => groupBooksBySection(filteredBooks), [filteredBooks]);

  useEffect(() => {
    if (!openingBook) return;

    const openTimer = setTimeout(() => {
      setSelectedBook(openingBook);
      setOpeningBook(null);
      setIsOpening(false);
    }, 420);

    return () => clearTimeout(openTimer);
  }, [openingBook]);

  function handleOpenBook(book: Book) {
    setOpeningBook(book);
    setIsOpening(true);
  }

  return (
    <main className="min-h-screen px-4 py-5 md:px-8">
      <section className="mx-auto flex min-h-[95vh] max-w-7xl flex-col overflow-hidden rounded-[28px] border border-[#9f8b6b] bg-[#f3ead8]/95 shadow-[0_22px_60px_rgba(58,42,24,0.18)]">
        <div className="border-b border-[#b8a383] bg-[linear-gradient(to_bottom,#f6efdf,#e7d9c1)] px-6 py-5 md:px-8">
          <div className="text-center">
            <p className="font-body text-[11px] uppercase tracking-[0.38em] text-[#6d5942]">
              Canon • Geography • Theology
            </p>

            <div className="mt-3 flex items-center justify-center gap-3 text-[#8a7558]">
              <div className="h-px w-20 bg-[#b79e76]" />
              <span className="text-sm">✦</span>
              <div className="h-px w-20 bg-[#b79e76]" />
            </div>

            <h1 className="font-title mt-4 text-6xl font-semibold tracking-[0.14em] text-[#2d2015] md:text-7xl">
              Sacra Scriptura
            </h1>

            <div className="mt-4 flex items-center justify-center gap-3 text-[#8a7558]">
              <div className="h-px w-16 bg-[#b79e76]" />
              <span className="text-sm">✦</span>
              <div className="h-px w-16 bg-[#b79e76]" />
            </div>

            <p className="font-body mx-auto mt-4 max-w-4xl text-lg leading-8 text-[#5b4a39]">
              An interactive atlas of the Protestant, Roman Catholic, and
              Eastern Orthodox biblical canons
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex h-[48vh] flex-col border-b border-[#b8a383] bg-[linear-gradient(to_bottom,#e4d6bf,#d7c5a6)] px-5 py-5 md:px-8 md:py-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-title text-3xl font-semibold tracking-[0.04em] text-[#2f2418]">
                  Map View
                </h2>
                <p className="font-body mt-1 text-lg text-[#5b4a39]">
                  Writing location, event locations, and audience locations will
                  appear here
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="font-body rounded-full border border-[#a78f6a] bg-[#f2eadb] px-3 py-1 text-base text-[#5a4938] shadow-sm">
                  Writing
                </span>
                <span className="font-body rounded-full border border-[#a78f6a] bg-[#f2eadb] px-3 py-1 text-base text-[#5a4938] shadow-sm">
                  Events
                </span>
                <span className="font-body rounded-full border border-[#a78f6a] bg-[#f2eadb] px-3 py-1 text-base text-[#5a4938] shadow-sm">
                  Audience
                </span>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[24px] border-2 border-[#b19a77] bg-[linear-gradient(to_bottom,#efe5d2,#ddd0b8)] shadow-[inset_0_2px_10px_rgba(92,68,38,0.10)]">
              <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="h-full w-full bg-[linear-gradient(to_right,transparent_24%,rgba(120,94,61,0.12)_25%,transparent_26%,transparent_49%,rgba(120,94,61,0.12)_50%,transparent_51%,transparent_74%,rgba(120,94,61,0.12)_75%,transparent_76%)]" />
              </div>

              <div className="relative text-center">
                <p className="font-title text-4xl font-semibold tracking-[0.05em] text-[#3f3021]">
                  Tabula Geographica
                </p>
                <p className="font-body mt-3 max-w-xl text-lg leading-8 text-[#5d4b39]">
                  Later this panel will highlight where a book was written,
                  where its events occurred, and where its audience lived.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col bg-[linear-gradient(to_bottom,#efe5d3,#e2d2b6)] px-5 py-5 md:px-8 md:py-6">
            {!selectedBook && !isOpening ? (
              <>
                <div className="mb-4 flex flex-col items-center justify-between gap-4 md:flex-row">
                  <div className="text-center md:text-left">
                    <h2 className="font-title text-3xl font-semibold tracking-[0.04em] text-[#2f2418]">
                      Bookshelf
                    </h2>
                    <p className="font-body mt-1 text-lg text-[#5b4a39]">
                      Explore the biblical canon by tradition
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2">
                    {(["all", "protestant", "catholic", "orthodox"] as Filter[]).map((value) => {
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
                          onClick={() => setFilter(value)}
                          className={`font-body rounded-full border px-4 py-2 text-base font-medium transition ${
                            filter === value
                              ? "border-[#4a3521] bg-[#4a3521] text-[#f7efe0]"
                              : "border-[#b9a07b] bg-[#efe5d2] text-[#4c3928] hover:bg-[#e5d7bf]"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-[24px] border border-[#ac9674] bg-[#e4d8c3] p-4 shadow-[inset_0_2px_8px_rgba(76,57,40,0.10)]">
                  <div className="overflow-x-auto rounded-t-2xl border border-[#8f7757] bg-[linear-gradient(to_bottom,#c8b79b,#b8a280)] p-5">
                    <div className="flex items-end gap-0">
                      {groupedBooks.map((group, groupIndex) => (
                        <div
                          key={group.section}
                          className={`flex items-end gap-2 ${
                            groupIndex > 0 ? "ml-8" : ""
                          }`}
                        >
                          {group.books.map((book) => (
                            <button
                              key={book.title}
                              onClick={() => handleOpenBook(book)}
                              className="group relative flex shrink-0 items-end outline-none transition duration-300 hover:-translate-y-2 hover:scale-[1.03]"
                              title={book.title}
                            >
                              <div
                                className={`relative flex ${book.height} ${book.width} items-center justify-center rounded-t-md border ${book.border} ${book.spine} px-1 shadow-[2px_4px_10px_rgba(56,40,22,0.30)] transition duration-300 group-hover:shadow-[5px_12px_20px_rgba(56,40,22,0.38)]`}
                              >
                                <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[#dbc791]/28" />
                                <div className="absolute right-[3px] top-2 bottom-2 w-px bg-[#24170f]/24" />

                                <div
                                  className={`absolute left-1.5 right-1.5 top-[18%] h-[2px] rounded-full ${book.accent} opacity-75`}
                                />
                                <div
                                  className={`absolute left-2 right-2 bottom-[30%] h-[2px] rounded-full ${book.accent} opacity-75`}
                                />

                                <div className="absolute left-1/2 top-[8%] -translate-x-1/2 text-[11px] text-[#ead8ae] opacity-95">
                                  {book.symbol}
                                </div>

                                <span
                                  className={`font-body rotate-180 text-center text-[13px] font-semibold tracking-[0.08em] [writing-mode:vertical-rl] ${book.text}`}
                                >
                                  {book.title}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 px-2">
                    {groupedBooks.map((group) => (
                      <div key={group.section} className="flex items-center gap-2">
                        <span className="text-xs text-[#6a563f]">✦</span>
                        <span className="font-body text-base tracking-[0.04em] text-[#5b4a39]">
                          {group.section}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 h-4 rounded-b-2xl bg-[linear-gradient(to_bottom,#6c4e31,#4f3823)] shadow-[inset_0_2px_4px_rgba(255,245,225,0.15)]" />
                </div>
              </>
            ) : isOpening && openingBook ? (
              <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[28px] border border-[#9c8462] bg-[linear-gradient(to_bottom,#eadbbf,#dbc5a1)] p-6 shadow-[inset_0_3px_10px_rgba(76,57,40,0.10)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,246,228,0.35),transparent_55%)]" />
                <div className="relative flex items-center justify-center">
                  <div className="origin-bottom animate-[bookLift_420ms_ease-out_forwards]">
                    <div
                      className={`relative flex ${openingBook.height} ${openingBook.width} items-center justify-center rounded-md border ${openingBook.border} ${openingBook.spine} px-2 shadow-[0_18px_30px_rgba(56,40,22,0.35)]`}
                    >
                      <div
                        className={`absolute left-2 right-2 top-[18%] h-[2px] rounded-full ${openingBook.accent} opacity-75`}
                      />
                      <div
                        className={`absolute left-2 right-2 bottom-[30%] h-[2px] rounded-full ${openingBook.accent} opacity-75`}
                      />
                      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 text-[#ead8ae]">
                        {openingBook.symbol}
                      </div>
                      <span
                        className={`font-body rotate-180 text-center text-lg font-semibold tracking-[0.08em] [writing-mode:vertical-rl] ${openingBook.text}`}
                      >
                        {openingBook.title}
                      </span>
                    </div>
                  </div>
                </div>

                <style jsx>{`
                  @keyframes bookLift {
                    0% {
                      transform: translateY(110px) scale(1) rotateX(0deg);
                      opacity: 0.9;
                    }
                    55% {
                      transform: translateY(0px) scale(1.15) rotateX(8deg);
                      opacity: 1;
                    }
                    100% {
                      transform: translateY(-6px) scale(1.22) rotateX(0deg);
                      opacity: 1;
                    }
                  }
                `}</style>
              </div>
            ) : selectedBook ? (
              <div className="rounded-[28px] border border-[#9c8462] bg-[linear-gradient(to_bottom,#eadbbf,#dbc5a1)] p-4 shadow-[inset_0_3px_10px_rgba(76,57,40,0.10)] md:p-6">
                <div className="mb-4 flex justify-end">
                  <button
                    onClick={() => setSelectedBook(null)}
                    className="font-body rounded-full border border-[#8f7757] bg-[#efe5d2] px-4 py-2 text-base font-medium text-[#4c3928] transition hover:bg-[#e2d2b6]"
                  >
                    Back to Shelf
                  </button>
                </div>

                <div className="relative grid gap-0 overflow-hidden rounded-[28px] border border-[#a58a65] bg-[linear-gradient(to_bottom,#f8f0df,#e9d7ba)] shadow-[0_10px_24px_rgba(64,46,27,0.14)] md:grid-cols-2">
                  <div className="absolute inset-y-0 left-1/2 hidden w-[22px] -translate-x-1/2 bg-[linear-gradient(to_right,#b2946c,#8b6b49,#b2946c)] opacity-75 md:block" />
                  <div className="absolute inset-y-5 left-1/2 hidden w-px -translate-x-1/2 bg-[#6f5234]/25 md:block" />

                  <div className="relative border-b border-[#c9b28b] p-6 md:border-b-0 md:border-r md:border-[#ccb692] md:p-8">
                    <div className="flex items-center gap-3 text-[#8a7558]">
                      <div className="h-px w-16 bg-[#b79e76]" />
                      <span className="text-sm">{selectedBook.symbol}</span>
                      <div className="h-px w-16 bg-[#b79e76]" />
                    </div>

                    <h2 className="font-title mt-4 text-5xl font-semibold tracking-[0.08em] text-[#2d2015]">
                      {selectedBook.title}
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {canonLabels(selectedBook).map((label) => (
                        <span
                          key={label}
                          className="font-body rounded-full border border-[#b69c78] bg-[#efe3cd] px-3 py-1 text-sm text-[#4c3928]"
                        >
                          {label}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 space-y-5">
                      <div>
                        <p className="font-body text-xs uppercase tracking-[0.28em] text-[#7b664f]">
                          Category
                        </p>
                        <p className="book-page-text font-body mt-2 text-xl leading-8 text-[#3f3021]">
                          {selectedBook.category}
                        </p>
                      </div>

                      <div>
                        <p className="font-body text-xs uppercase tracking-[0.28em] text-[#7b664f]">
                          Traditional Author
                        </p>
                        <p className="book-page-text font-body mt-2 text-xl leading-8 text-[#3f3021]">
                          {selectedBook.traditionalAuthor}
                        </p>
                      </div>

                      <div>
                        <p className="font-body text-xs uppercase tracking-[0.28em] text-[#7b664f]">
                          Date Written
                        </p>
                        <p className="book-page-text font-body mt-2 text-xl leading-8 text-[#3f3021]">
                          {selectedBook.dateWritten}
                        </p>
                      </div>

                      <div>
                        <p className="font-body text-xs uppercase tracking-[0.28em] text-[#7b664f]">
                          Place Written
                        </p>
                        <p className="book-page-text font-body mt-2 text-xl leading-8 text-[#3f3021]">
                          {selectedBook.placeWritten}
                        </p>
                      </div>

                      <div>
                        <p className="font-body text-xs uppercase tracking-[0.28em] text-[#7b664f]">
                          Audience
                        </p>
                        <p className="book-page-text font-body mt-2 text-xl leading-8 text-[#3f3021]">
                          {selectedBook.audience}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative p-6 md:p-8">
                    <div className="space-y-8">
                      <PageSection title="Summary">
                        <p>{selectedBook.summary}</p>
                      </PageSection>

                      <PageSection title="Historical Context">
                        <p>{selectedBook.historicalContext}</p>
                      </PageSection>

                      <PageSection title="Key Doctrines">
                        <TagList items={selectedBook.keyDoctrines} />
                      </PageSection>

                      <PageSection title="Key Themes">
                        <TagList items={selectedBook.keyThemes} />
                      </PageSection>

                      <PageSection title="Major Figures">
                        <TagList items={selectedBook.majorFigures} />
                      </PageSection>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}