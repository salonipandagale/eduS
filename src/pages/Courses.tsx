
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Info,
  Layers,
  Sparkles,
  X,
} from "lucide-react";

type Course = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructors: string;
  image: string;
  imageAlt: string;
  price: number;
  originalPrice?: number;
  features: string[];
  theme: "dark" | "light" | "combo";
};

const courses: Course[] = [
  {
    id: "mathematics",
    title: "Class 12 Mathematics",
    subtitle: "Mathematics",
    description:
      "Class 12 Maharashtra Board Crash Course and MHT-CET preparation in Mathematics.",
    instructors: "Anand Rathi Sir",
    image: "/images/teachers/anand-rathi.webp",
    imageAlt: "Anand Rathi Sir",
    price: 999,
    features: [
      "Maharashtra Board Crash Course",
      "MHT-CET preparation",
      "Mathematics",
    ],
    theme: "dark",
  },
  {
    id: "physics",
    title: "Class 12 Physics",
    subtitle: "Physics",
    description:
      "Class 12 Maharashtra Board Crash Course and MHT-CET preparation in Physics.",
    instructors: "Saloni Pandagale",
    image: "/images/teachers/saloni-pandagale.webp",
    imageAlt: "Saloni Pandagale",
    price: 999,
    features: [
      "Maharashtra Board Crash Course",
      "MHT-CET preparation",
      "Physics",
    ],
    theme: "light",
  },
  {
    id: "combo",
    title: "Mathematics + Physics",
    subtitle: "Complete Combo Pack",
    description:
      "Get both Class 12 Mathematics and Physics courses together in one value pack.",
    instructors: "Anand Rathi Sir & Saloni Pandagale",
    image: "/images/edus-combo-course-visual.webp",
    imageAlt: "Mathematics and Physics course bundle",
    price: 1799,
    originalPrice: 1998,
    features: [
      "Class 12 Mathematics Crash Course",
      "Class 12 Physics Crash Course",
      "MHT-CET preparation in both subjects",
    ],
    theme: "combo",
  },
];

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function Courses() {
  const [selectedCourse, setSelectedCourse] =
    useState<Course | null>(null);

  useEffect(() => {
    if (!selectedCourse) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCourse(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedCourse]);

  return (
    <main className="min-h-screen bg-edus-ivory">

      {/* COURSE LISTING */}
      <section className="bg-edus-ivory py-12 sm:py-16 md:py-20">

        <div className="site-container">

          {/* INTRODUCTION */}
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="section-label">
                FIND YOUR COURSE
              </p>

              <h1 className="section-heading mt-4">
                Your preparation.
                <span className="italic text-[#A48755]">
                  {" "}Your choice.
                </span>
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-7 text-edus-muted">
              Select the course that matches your preparation
              needs and begin learning with eduS.
            </p>

          </div>


          {/* THREE COURSE CARDS */}
          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">

            {courses.map((course) => {

              const isDark = course.theme === "dark";
              const isCombo = course.theme === "combo";

              return (

                <article
                  key={course.id}
                  className={`group relative flex min-w-0 flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    isCombo
                      ? "border-edus-gold bg-white shadow-lg shadow-edus-gold/10"
                      : isDark
                        ? "border-edus-navy bg-edus-navy text-white"
                        : "border-edus-border bg-white text-edus-navy"
                  }`}
                >

                  {/* COMBO LABEL */}
                  {isCombo && (
                    <div className="absolute left-4 top-4 z-20 flex items-center gap-2 bg-edus-gold px-4 py-2 text-[10px] font-extrabold tracking-wider text-edus-navy sm:left-5">
                      <Sparkles size={14} />
                      BEST VALUE COMBO
                    </div>
                  )}


                  {/* COURSE IMAGE */}
                  <div
                    className={`relative flex h-[230px] items-center justify-center overflow-hidden sm:h-[260px] ${
                      isCombo
                        ? "bg-edus-navy"
                        : "bg-[#E9EDF2]"
                    }`}
                  >

                    {!isCombo && (
                      <>
                        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-edus-gold/30" />

                        <div className="pointer-events-none absolute -right-5 -top-9 h-40 w-40 rounded-full border border-edus-gold/20" />

                        <span className="absolute left-5 top-5 z-10 bg-edus-gold px-4 py-2 text-[10px] font-bold tracking-widest text-edus-navy">
                          CLASS 12
                        </span>
                      </>
                    )}

                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      loading="lazy"
                      className={`relative z-[1] h-full w-full transition-transform duration-500 group-hover:scale-[1.035] ${
                        isCombo
                          ? "object-cover"
                          : "object-contain object-bottom"
                      }`}
                    />

                  </div>


                  {/* COURSE DETAILS */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">

                    <p className="text-[10px] font-bold tracking-[2px] text-[#A48755]">
                      {isCombo ? "TWO SUBJECTS · ONE PACK" : "CLASS 12 · ONLINE COURSE"}
                    </p>

                    <h2
                      className={`mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl ${
                        isDark ? "text-white" : "text-edus-navy"
                      }`}
                    >
                      {course.title}
                    </h2>

                    <p
                      className={`mt-3 min-h-[48px] text-sm leading-6 ${
                        isDark
                          ? "text-gray-300"
                          : "text-edus-muted"
                      }`}
                    >
                      {course.description}
                    </p>


                    {/* COURSE FEATURES */}
                    <div
                      className={`mt-6 space-y-4 border-b pb-6 ${
                        isDark
                          ? "border-white/15"
                          : "border-edus-border"
                      }`}
                    >

                      {course.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-edus-gold"
                          />

                          <span
                            className={`text-xs leading-5 sm:text-sm ${
                              isDark
                                ? "text-gray-200"
                                : "text-edus-navy"
                            }`}
                          >
                            {feature}
                          </span>
                        </div>
                      ))}

                    </div>


                    {/* INSTRUCTOR */}
                    <div className="mt-5 flex items-start gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-edus-gold/15 text-[#A48755]">
                        {isCombo ? (
                          <Layers size={19} />
                        ) : (
                          <GraduationCap size={20} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p
                          className={`text-[10px] font-semibold tracking-wider ${
                            isDark
                              ? "text-gray-400"
                              : "text-edus-muted"
                          }`}
                        >
                          {isCombo ? "COURSE INSTRUCTORS" : "COURSE INSTRUCTOR"}
                        </p>

                        <p
                          className={`mt-1 text-sm font-bold leading-5 ${
                            isDark
                              ? "text-white"
                              : "text-edus-navy"
                          }`}
                        >
                          {course.instructors}
                        </p>
                      </div>

                    </div>


                    {/* PRICE */}
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3">

                      <div>
                        {course.originalPrice && (
                          <p className="text-xs text-edus-muted line-through">
                            {formatPrice(course.originalPrice)}
                          </p>
                        )}

                        <p
                          className={`font-display text-4xl font-semibold ${
                            isDark || isCombo
                              ? "text-[#A48755]"
                              : "text-edus-navy"
                          }`}
                        >
                          {formatPrice(course.price)}
                        </p>
                      </div>

                      {course.originalPrice && (
                        <span className="bg-edus-gold/15 px-3 py-2 text-xs font-bold text-edus-navy">
                          SAVE {formatPrice(course.originalPrice - course.price)}
                        </span>
                      )}

                    </div>


                    {/* ACTION BUTTONS */}
                    <div className="mt-7 grid grid-cols-2 gap-3">

                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className={`inline-flex min-w-0 items-center justify-center gap-2 border px-2 py-3.5 text-[10px] font-extrabold tracking-wide transition-all sm:px-3 sm:text-xs ${
                          isDark
                            ? "border-edus-gold/70 text-white hover:bg-white/10"
                            : "border-edus-navy text-edus-navy hover:border-edus-gold hover:bg-edus-ivory"
                        }`}
                      >
                        <Info size={15} />
                        MORE INFO
                      </button>

                      <Link
                        to={`/contact?course=${encodeURIComponent(course.title)}`}
                        className={`inline-flex min-w-0 items-center justify-center gap-2 px-2 py-3.5 text-[10px] font-extrabold tracking-wide transition-all sm:px-3 sm:text-xs ${
                          isDark
                            ? "bg-edus-gold text-edus-navy hover:bg-edus-goldLight"
                            : "bg-edus-navy text-white hover:bg-edus-gold hover:text-edus-navy"
                        }`}
                      >
                        ENROLL NOW
                        <ArrowRight size={15} />
                      </Link>

                    </div>

                  </div>

                  <div className="h-[3px] w-full bg-edus-gold" />

                </article>
              );
            })}

          </div>

        </div>

      </section>


      {/* COURSE DETAILS MODAL */}
      {selectedCourse && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#07111F]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCourse(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
        >

          <div
            className="relative my-auto w-full max-w-lg bg-edus-ivory p-6 shadow-2xl sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setSelectedCourse(null)}
              aria-label="Close course information"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-edus-border text-edus-navy transition-colors hover:border-edus-gold"
            >
              <X size={20} />
            </button>

            <p className="section-label">
              COURSE INFORMATION
            </p>

            <h2
              id="course-modal-title"
              className="mt-5 pr-10 font-display text-3xl font-semibold text-edus-navy"
            >
              {selectedCourse.title}
            </h2>

            <div className="gold-divider mt-5" />

            <p className="mt-6 text-sm leading-7 text-edus-muted">
              {selectedCourse.description}
            </p>

            <div className="mt-7 space-y-4">

              {selectedCourse.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#A48755]"
                  />

                  <span className="text-sm text-edus-navy">
                    {feature}
                  </span>
                </div>
              ))}

            </div>

            <div className="mt-7 border-t border-edus-border pt-6">

              <p className="text-xs font-semibold text-edus-muted">
                {selectedCourse.theme === "combo"
                  ? "COURSE INSTRUCTORS"
                  : "COURSE INSTRUCTOR"}
              </p>

              <p className="mt-2 font-semibold text-edus-navy">
                {selectedCourse.instructors}
              </p>

              <p className="mt-5 font-display text-4xl font-semibold text-[#A48755]">
                {formatPrice(selectedCourse.price)}
              </p>

            </div>

            <Link
              to={`/contact?course=${encodeURIComponent(selectedCourse.title)}`}
              className="mt-7 flex w-full items-center justify-center gap-3 bg-edus-navy px-5 py-4 text-xs font-extrabold tracking-wide text-white transition-colors hover:bg-edus-gold hover:text-edus-navy"
            >
              ENQUIRE ABOUT THIS COURSE
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      )}

    </main>
  );
}
