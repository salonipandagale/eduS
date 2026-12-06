
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
  ZoomIn,
} from "lucide-react";

import { Link } from "react-router-dom";

type Category =
  | "All Results"
  | "Class 12 Boards"
  | "MHT-CET"
  | "JEE / IIT";

type ResultImage = {
  id: number;
  src: string;
  title: string;
  categories: Category[];
};

const filters: Category[] = [
  "All Results",
  "Class 12 Boards",
  "MHT-CET",
  "JEE / IIT",
];

const results: ResultImage[] = [
  {
    id: 1,
    src: "/images/results/result-01-jee-2026-iit-selection.jpeg",
    title: "JEE 2026 – IIT Selection",
    categories: ["JEE / IIT"],
  },
  {
    id: 2,
    src: "/images/results/result-02-mht-cet-chemistry.jpeg",
    title: "MHT-CET – Chemistry",
    categories: ["MHT-CET"],
  },
  {
    id: 3,
    src: "/images/results/result-03-mht-cet-mathematics.jpeg",
    title: "MHT-CET – Mathematics",
    categories: ["MHT-CET"],
  },
  {
    id: 4,
    src: "/images/results/result-04-mht-cet-physics.jpeg",
    title: "MHT-CET – Physics",
    categories: ["MHT-CET"],
  },
  {
    id: 5,
    src: "/images/results/result-05-class-12-biology.jpeg",
    title: "Class 12 – Biology",
    categories: ["Class 12 Boards"],
  },
  {
    id: 6,
    src: "/images/results/result-06-multi-exam-achievements-portrait.jpeg",
    title: "Multiple Examination Achievements",
    categories: ["Class 12 Boards", "MHT-CET", "JEE / IIT"],
  },
  {
    id: 7,
    src: "/images/results/result-07-multi-exam-achievements-square.jpeg",
    title: "Student Achievement Highlights",
    categories: ["Class 12 Boards", "MHT-CET", "JEE / IIT"],
  },
  {
    id: 8,
    src: "/images/results/result-08-iit-selection-poster.jpeg",
    title: "IIT Selection Achievement",
    categories: ["JEE / IIT"],
  },
  {
    id: 9,
    src: "/images/results/result-09-mht-cet-achievements-landscape.jpeg",
    title: "MHT-CET and IIT Achievements",
    categories: ["MHT-CET", "JEE / IIT"],
  },
  {
    id: 10,
    src: "/images/results/result-10-multi-year-achievements.webp",
    title: "Multi-Year Student Achievements",
    categories: ["Class 12 Boards", "MHT-CET", "JEE / IIT"],
  },
  {
    id: 11,
    src: "/images/results/result-11-mht-cet-2025-achievements.jpeg",
    title: "MHT-CET and Board Achievements",
    categories: ["Class 12 Boards", "MHT-CET", "JEE / IIT"],
  },
  {
    id: 12,
    src: "/images/results/result-12-multi-year-achievements-portrait.jpeg",
    title: "Multi-Year Academic Achievements",
    categories: ["Class 12 Boards", "MHT-CET", "JEE / IIT"],
  },
];

export default function Results() {
  const [activeFilter, setActiveFilter] =
    useState<Category>("All Results");

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const filteredResults = results.filter((result) => {
    if (activeFilter === "All Results") return true;
    return result.categories.includes(activeFilter);
  });

  const activeImage =
    selectedIndex !== null ? results[selectedIndex] : null;

  const showPrevious = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex - 1 + results.length) % results.length
    );
  };

  const showNext = () => {
    if (selectedIndex === null) return;

    setSelectedIndex(
      (selectedIndex + 1) % results.length
    );
  };

  // Keyboard navigation and background scroll control
  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + results.length) % results.length
        );
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current + 1) % results.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <main className="min-h-screen bg-edus-ivory">

      {/* GALLERY SECTION */}
      <section className="section-space">

        <div className="site-container">

          {/* SECTION INTRODUCTION */}
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            <div>
              <p className="section-label">
                THE RESULTS GALLERY
              </p>

              <h1 className="section-heading mt-4">
                Moments worth
                <span className="italic text-[#A48755]">
                  {" "}celebrating.
                </span>
              </h1>

              <p className="section-description mt-4 max-w-xl">
                Explore the result posters and academic
                achievements of our students.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-edus-muted">
              <ImageIcon size={18} className="text-edus-gold" />
              <span>{filteredResults.length} result posters</span>
            </div>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-10 overflow-x-auto pb-3">
            <div className="flex min-w-max items-center gap-3">

              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`whitespace-nowrap border px-5 py-3 text-xs font-bold tracking-wide transition-all duration-300 sm:text-sm ${
                      isActive
                        ? "border-edus-navy bg-edus-navy text-white shadow-md"
                        : "border-edus-border bg-white text-edus-muted hover:border-edus-gold hover:text-edus-navy"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}

            </div>
          </div>

          {/* RESULTS MASONRY GALLERY */}
          <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">

            {filteredResults.map((result) => {

              const originalIndex = results.findIndex(
                (item) => item.id === result.id
              );

              return (
                <article
                  key={result.id}
                  className="mb-6 break-inside-avoid"
                >

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(originalIndex)}
                    aria-label={`View ${result.title}`}
                    className="group relative block w-full overflow-hidden border border-edus-border bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-edus-gold/70 hover:shadow-xl"
                  >

                    {/* IMAGE */}
                    <div className="relative bg-white p-2 sm:p-3">

                      <img
                        src={result.src}
                        alt={result.title}
                        loading="lazy"
                        className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                      />

                      {/* HOVER OVERLAY */}
                      <div className="absolute inset-2 flex items-center justify-center bg-edus-navy/0 transition-all duration-300 group-hover:bg-edus-navy/30 sm:inset-3">

                        <div className="flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-edus-gold text-edus-navy opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                          <ZoomIn size={23} />
                        </div>

                      </div>

                    </div>

                    {/* IMAGE INFORMATION */}
                    <div className="border-t border-edus-border px-4 py-4 sm:px-5">

                      <div className="flex items-start justify-between gap-3">

                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-edus-navy sm:text-base">
                            {result.title}
                          </h3>

                          <p className="mt-1 text-xs text-edus-muted">
                            Saraswati Coaching Classes
                          </p>
                        </div>

                        <ZoomIn
                          size={17}
                          className="mt-1 shrink-0 text-edus-gold"
                        />

                      </div>

                    </div>

                    <div className="h-[3px] w-0 bg-edus-gold transition-all duration-300 group-hover:w-full" />

                  </button>

                </article>
              );
            })}

          </div>

          {/* EMPTY STATE */}
          {filteredResults.length === 0 && (
            <div className="py-20 text-center">

              <ImageIcon
                size={40}
                className="mx-auto text-edus-gold"
              />

              <h3 className="mt-5 font-display text-2xl text-edus-navy">
                No results found
              </h3>

              <p className="mt-3 text-sm text-edus-muted">
                Select another category to explore the gallery.
              </p>

            </div>
          )}

        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="bg-edus-navy py-16 text-white sm:py-20">

        <div className="site-container text-center">

          <p className="section-label !text-edus-gold">
            EVERY ACHIEVEMENT MATTERS
          </p>

          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            Every result tells a story.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-300">
            Behind every achievement is a journey of learning,
            effort and determination.
          </p>

          <Link
            to="/courses"
            className="btn-gold mt-8 inline-flex items-center gap-3"
          >
            EXPLORE OUR COURSES
            <ArrowRight size={17} />
          </Link>

        </div>

      </section>

      {/* FULL SCREEN IMAGE VIEWER */}
      {activeImage && selectedIndex !== null && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07111F]/95 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Result image viewer"
        >

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-[110] flex h-11 w-11 items-center justify-center border border-white/20 bg-edus-navy text-white transition-colors hover:border-edus-gold hover:text-edus-gold sm:right-7 sm:top-7"
          >
            <X size={22} />
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous result"
            className="absolute left-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-edus-navy/90 text-white transition-colors hover:border-edus-gold hover:text-edus-gold sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={25} />
          </button>

          {/* IMAGE AND CAPTION */}
          <div
            className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-4 px-8 py-14 sm:px-16"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="flex min-h-0 flex-1 items-center justify-center">

              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-h-full max-w-full object-contain"
              />

            </div>

            <div className="shrink-0 text-center">

              <h3 className="text-sm font-semibold text-white sm:text-base">
                {activeImage.title}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                {selectedIndex + 1} of {results.length}
              </p>

            </div>

          </div>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next result"
            className="absolute right-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-edus-navy/90 text-white transition-colors hover:border-edus-gold hover:text-edus-gold sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight size={25} />
          </button>

          {/* BACK BUTTON FOR SMALL SCREENS */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute bottom-4 left-1/2 z-[110] inline-flex -translate-x-1/2 items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-edus-gold hover:text-edus-gold sm:hidden"
          >
            <ArrowLeft size={15} />
            BACK TO GALLERY
          </button>

        </div>

      )}

    </main>
  );
}
