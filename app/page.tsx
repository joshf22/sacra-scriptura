"use client";

import { useMemo, useState } from "react";
import { books, type Book, type Filter } from "../data/books";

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
      <div className="mt-3 text-lg leading-8 text-[#564635]">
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

  return order
    .map((section) => ({
      section,
      books: items.filter((book) => book.section === section),
    }))
    .filter((group) => group.books.length > 0);
}

function OrnamentedSpine({
  book,
  onClick,
  dimmed,
}: {
  book: Book;
  onClick: () => void;
  dimmed?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={book.title}
      className={`group relative flex shrink-0 items-end outline-none transition duration-300 ${
        dimmed
          ? "opacity-35 blur-[0.2px]"
          : "hover:-translate-y-2 hover:scale-[1.03]"
      }`}
    >
      <div
        className={`relative flex ${book.height} ${book.width} items-center justify-center rounded-t-md border ${book.border} ${book.spine} px-1 shadow-[2px_4px_10px_rgba(56,40,22,0.30)]`}
      >
        <div className="absolute left-[3px] top-2 bottom-2 w-px bg-[#dbc791]/28" />
        <div className="absolute right-[3px] top-2 bottom-2 w-px bg-[#24170f]/24" />

        <div className="absolute left-1/2 top-[11%] -translate-x-1/2 text-[11px] text-[#ead8ae] opacity-95">
          {book.symbol}
        </div>

        <div
          className={`absolute left-2 right-2 top-[24%] h-[2px] rounded-full ${book.accent} opacity-75`}
        />

        <div
          className={`absolute left-2 right-2 bottom-[22%] h-[2px] rounded-full ${book.accent} opacity-75`}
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

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    if (filter === "all") return books;
    return books.filter((book) => book[filter]);
  }, [filter]);

  const shelf1Books = filteredBooks.filter((book) => book.shelf === 1);
  const shelf2Books = filteredBooks.filter((book) => book.shelf === 2);

  const groupedShelf1 = useMemo(
    () => groupBooksBySection(shelf1Books),
    [shelf1Books]
  );

  const groupedShelf2 = useMemo(
    () => groupBooksBySection(shelf2Books),
    [shelf2Books]
  );

  return (
    <main className="min-h-screen px-4 py-5 md:px-8">
      <section className="mx-auto flex min-h-[95vh] max-w-7xl flex-col overflow-hidden rounded-[28px] border border-[#9f8b6b] bg-[#f3ead8]/95 shadow-[0_22px_60px_rgba(58,42,24,0.18)]">

        {/* HEADER */}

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

            <h1 className="mt-4 text-6xl font-semibold tracking-[0.14em] text-[#2d2015] md:text-7xl">
              Sacra Scriptura
            </h1>

            <p className="mx-auto mt-4 max-w-4xl text-lg leading-8 text-[#5b4a39]">
              An interactive atlas of the Protestant, Roman Catholic,
              and Eastern Orthodox biblical canons
            </p>

          </div>
        </div>

        {/* MAP */}

        <div className="flex flex-1 flex-col">

          <div className="flex h-[44vh] flex-col border-b border-[#b8a383] bg-[linear-gradient(to_bottom,#e4d6bf,#d7c5a6)] px-5 py-5 md:px-8 md:py-6">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-3xl font-semibold text-[#2f2418]">
                  Map View
                </h2>

                <p className="mt-1 text-lg text-[#5b4a39]">
                  Writing location, event locations, and audience locations
                </p>
              </div>

            </div>

            <div className="flex flex-1 items-center justify-center rounded-[24px] border border-[#b19a77] bg-[#efe5d2]">

              <p className="text-xl text-[#5d4b39]">
                Map coming soon
              </p>

            </div>

          </div>

          {/* BOOKSHELF */}

          <div className="relative flex flex-1 flex-col bg-[linear-gradient(to_bottom,#efe5d3,#e2d2b6)] px-5 py-5 md:px-8 md:py-6">

            <div className="mb-4 flex flex-col items-center justify-between gap-4 md:flex-row">

              <div>
                <h2 className="text-3xl font-semibold text-[#2f2418]">
                  Bookshelf
                </h2>

                <p className="text-lg text-[#5b4a39]">
                  Explore the biblical canon
                </p>
              </div>

              <div className="flex gap-2">

                {(["all","protestant","catholic","orthodox"] as Filter[]).map((value) => {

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
                      className={`rounded-full border px-4 py-2 ${
                        filter === value
                          ? "bg-[#4a3521] text-white"
                          : "bg-[#efe5d2]"
                      }`}
                    >
                      {label}
                    </button>
                  );

                })}

              </div>

            </div>

            {/* SHELF 1 */}

            <div className="flex items-end gap-3">

              {groupedShelf1.map(group =>
                group.books.map(book => (
                  <OrnamentedSpine
                    key={book.title}
                    book={book}
                    onClick={() => setSelectedBook(book)}
                  />
                ))
              )}

            </div>

            {/* SHELF 2 */}

            <div className="mt-10 flex items-end gap-3">

              {groupedShelf2.map(group =>
                group.books.map(book => (
                  <OrnamentedSpine
                    key={book.title}
                    book={book}
                    onClick={() => setSelectedBook(book)}
                  />
                ))
              )}

            </div>

          </div>

        </div>

        {/* FOOTER */}

        <div className="border-t border-[#b8a383] bg-[#e3d4bb] px-6 py-3 text-center">
          <p className="text-[#5e4a38]">
            © Joshua Fischer 2026
          </p>
        </div>

      </section>
    </main>
  );
}