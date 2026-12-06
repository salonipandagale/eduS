
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Target,
} from "lucide-react";

import { Link } from "react-router-dom";

const courses = [
  {
    id: "mathematics",
    number: "01",
    subject: "MATHEMATICS",
    title: "Class 12 Mathematics",
    description:
      "Prepare for your Maharashtra Board examinations and MHT-CET with focused mathematics learning.",
    teacher: "Anand Rathi Sir",
    image: "/images/teachers/anand-rathi.webp",
    imageAlt: "Anand Rathi Sir",
    tags: [
      "Maharashtra Board Crash Course",
      "MHT-CET",
    ],
    theme: "dark",
  },
  {
    id: "physics",
    number: "02",
    subject: "PHYSICS",
    title: "Class 12 Physics",
    description:
      "Build conceptual clarity and prepare systematically for Maharashtra Board examinations and MHT-CET.",
    teacher: "Saloni Pandagale",
    image: "/images/teachers/saloni-pandagale.webp",
    imageAlt: "Saloni Pandagale",
    tags: [
      "Maharashtra Board Crash Course",
      "MHT-CET",
    ],
    theme: "light",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-edus-ivory py-20 md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-edus-gold/15" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full border border-edus-navy/5" />

      <div className="site-container relative z-10">

        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="h-[2px] w-8 bg-edus-gold" />

            <span className="section-label">
              EXPLORE OUR COURSES
            </span>

            <div className="h-[2px] w-8 bg-edus-gold" />
          </div>

          <h2 className="section-heading leading-tight">
            Learn from the right guidance.
            <br className="hidden sm:block" />
            <span className="italic text-[#A48755]">
              Prepare for what lies ahead.
            </span>
          </h2>

          <div className="gold-divider mx-auto mt-7" />

          <p className="section-description mx-auto mt-7 max-w-2xl">
            Explore our Class 12 Maharashtra Board Crash
            Courses and MHT-CET preparation in Mathematics
            and Physics. Choose your subject and begin
            your learning journey with eduS.
          </p>

        </div>


        {/* COURSE CARDS */}
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-7 md:grid-cols-2 lg:mt-16 lg:gap-8">

          {courses.map((course) => {
            const isDark = course.theme === "dark";

            return (
              <article
                key={course.id}
                className={`group relative flex h-full flex-col overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  isDark
                    ? "border-edus-navy bg-edus-navy text-white"
                    : "border-edus-border bg-white text-edus-navy"
                }`}
              >

                {/* TEACHER IMAGE AREA */}
                <div
                  className={`relative flex h-[250px] items-center justify-center overflow-hidden sm:h-[290px] ${
                    isDark
                      ? "bg-[#E9EDF2]"
                      : "bg-[#EEF1F5]"
                  }`}
                >

                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-edus-gold/30" />
                    <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-edus-gold/20" />
                  </div>

                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  {/* SUBJECT LABEL */}
                  <div className="absolute bottom-4 left-4 z-20 bg-edus-navy px-4 py-2 text-[10px] font-bold tracking-[2px] text-edus-gold sm:left-6">
                    {course.subject}
                  </div>

                  {/* COURSE NUMBER */}
                  <span className="absolute right-5 top-4 z-20 font-display text-4xl font-semibold text-edus-navy/20">
                    {course.number}
                  </span>

                </div>


                {/* COURSE INFORMATION */}
                <div className="relative flex flex-1 flex-col p-6 sm:p-8">

                  <div className="flex items-center gap-2 text-edus-gold">
                    <GraduationCap size={19} />

                    <span className="text-[10px] font-bold tracking-[2px]">
                      CLASS 12 · ONLINE COURSE
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                    {course.title}
                  </h3>

                  <p
                    className={`mt-4 text-sm leading-7 ${
                      isDark
                        ? "text-gray-300"
                        : "text-edus-muted"
                    }`}
                  >
                    {course.description}
                  </p>


                  {/* COURSE CONTENT */}
                  <div className="mt-6 space-y-3">

                    {course.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center gap-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-edus-gold/15 text-edus-gold">
                          <BookOpen size={15} />
                        </span>

                        <span
                          className={`text-xs font-semibold sm:text-sm ${
                            isDark
                              ? "text-gray-200"
                              : "text-edus-navy"
                          }`}
                        >
                          {tag}
                        </span>
                      </div>
                    ))}

                  </div>


                  {/* TEACHER NAME */}
                  <div
                    className={`mt-7 flex items-center gap-3 border-t pt-5 ${
                      isDark
                        ? "border-white/15"
                        : "border-edus-border"
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center bg-edus-gold/15 text-edus-gold">
                      <Target size={19} />
                    </div>

                    <div>
                      <p
                        className={`text-[10px] font-semibold tracking-wider ${
                          isDark
                            ? "text-gray-400"
                            : "text-edus-muted"
                        }`}
                      >
                        COURSE INSTRUCTOR
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {course.teacher}
                      </p>
                    </div>
                  </div>


                  {/* COURSE BUTTON */}
                  <div className="mt-auto pt-7">

                    <Link
                      to="/courses"
                      className={`flex w-full items-center justify-between px-5 py-4 text-xs font-extrabold tracking-wide transition-all duration-300 ${
                        isDark
                          ? "bg-edus-gold text-edus-navy hover:bg-edus-goldLight"
                          : "bg-edus-navy text-white hover:bg-edus-gold hover:text-edus-navy"
                      }`}
                    >
                      <span>EXPLORE COURSE DETAILS</span>

                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>

                  </div>

                </div>

                {/* BOTTOM ACCENT */}
                <div className="h-[3px] w-full bg-edus-gold" />

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}
