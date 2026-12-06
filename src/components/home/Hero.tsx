
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  GraduationCap,
  TrendingUp,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

const learningStages = [
  {
    icon: BookOpen,
    title: "LEARN",
    subtitle: "Build your foundation",
    position: "left-0 top-[13%]",
    delay: "0s",
  },
  {
    icon: Lightbulb,
    title: "UNDERSTAND",
    subtitle: "Discover concepts",
    position: "right-0 top-[13%]",
    delay: "1s",
  },
  {
    icon: Brain,
    title: "PRACTICE",
    subtitle: "Strengthen your skills",
    position: "left-0 bottom-[13%]",
    delay: "2s",
  },
  {
    icon: TrendingUp,
    title: "PROGRESS",
    subtitle: "Move towards your goals",
    position: "right-0 bottom-[13%]",
    delay: "3s",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-edus-navy text-white">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full border border-edus-gold/10" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[600px] w-[600px] rounded-full border border-edus-gold/15" />

      <div className="pointer-events-none absolute right-[15%] top-0 h-full w-px bg-white/[0.035]" />


      <div className="site-container relative z-10 grid items-center gap-10 py-16 sm:py-20 lg:min-h-[760px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-20">

        {/* LEFT SIDE: EDU S INTRODUCTION */}
        <div className="relative z-20 mx-auto w-full max-w-2xl lg:mx-0">

          <div className="mb-7 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-edus-gold" />

            <p className="text-[10px] font-bold tracking-[2.5px] text-edus-gold sm:text-xs sm:tracking-[3px]">
              CLASS 12 MAHARASHTRA BOARD · MHT CET
            </p>
          </div>


          <h1 className="font-display text-[43px] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">
            Learn with
            <br />
            <span className="text-white">purpose.</span>
            <br />
            <span className="italic text-edus-gold">
              Grow with confidence.
            </span>
          </h1>


          <div className="mt-8 h-[3px] w-16 bg-edus-gold" />


          <p className="mt-7 max-w-xl text-sm leading-8 text-gray-300 sm:text-base">
            eduS brings structured online learning and focused
            exam preparation to Class 12 Maharashtra State Board
            and MHT CET aspirants. Strengthen your concepts,
            learn systematically and move towards your academic goals
            with confidence.
          </p>


          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">

            <Link
              to="/courses"
              className="btn-gold group inline-flex items-center gap-3"
            >
              EXPLORE OUR COURSES

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>


            <Link
              to="/about"
              className="inline-flex items-center gap-3 border border-white/30 px-5 py-4 text-xs font-bold tracking-wide text-white transition-all duration-300 hover:border-edus-gold hover:text-edus-gold"
            >
              DISCOVER eduS

              <ArrowUpRight size={17} />
            </Link>

          </div>


          {/* EDU S LEARNING APPROACH */}
          <div className="mt-12 border-t border-white/10 pt-7 sm:mt-14">

            <p className="text-[10px] font-bold tracking-[3px] text-gray-400">
              THE eduS APPROACH
            </p>

            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">

              <div className="flex items-center gap-3">
                <GraduationCap
                  size={25}
                  className="shrink-0 text-edus-gold"
                />

                <p className="text-xs font-semibold leading-5 text-gray-200">
                  Quality
                  <br />
                  Education
                </p>
              </div>


              <div className="flex items-center gap-3">
                <BookOpen
                  size={23}
                  className="shrink-0 text-edus-gold"
                />

                <p className="text-xs font-semibold leading-5 text-gray-200">
                  Structured
                  <br />
                  Learning
                </p>
              </div>


              <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                <TrendingUp
                  size={23}
                  className="shrink-0 text-edus-gold"
                />

                <p className="text-xs font-semibold leading-5 text-gray-200">
                  Focused
                  <br />
                  Preparation
                </p>
              </div>

            </div>
          </div>

        </div>



        {/* RIGHT SIDE: eduS LEARNING UNIVERSE */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center">

          {/* OUTER ROTATING ORBIT */}
          <div className="pointer-events-none absolute h-[94%] w-[94%] animate-spin rounded-full border border-edus-gold/30 [animation-duration:55s]">

            {/* ORBIT GOLD MARKERS */}
            <span className="absolute left-[18%] top-[8%] h-2.5 w-2.5 rounded-full bg-edus-gold shadow-[0_0_14px_rgba(197,164,109,0.9)]" />

            <span className="absolute bottom-[12%] right-[16%] h-2 w-2 rounded-full bg-edus-gold/80 shadow-[0_0_12px_rgba(197,164,109,0.8)]" />

            <span className="absolute right-[2%] top-[48%] h-1.5 w-1.5 rounded-full bg-white/80" />

          </div>


          {/* SECOND ORBIT */}
          <div className="pointer-events-none absolute h-[78%] w-[78%] animate-spin rounded-full border border-white/20 border-dashed [animation-duration:75s] [animation-direction:reverse]" />


          {/* INNER GOLD ORBIT */}
          <div className="pointer-events-none absolute h-[62%] w-[62%] animate-[pulse_6s_ease-in-out_infinite] rounded-full border border-edus-gold/35" />


          {/* CENTRAL LIGHT GLOW */}
          <div className="pointer-events-none absolute h-[52%] w-[52%] animate-pulse rounded-full bg-edus-gold/[0.10] blur-3xl [animation-duration:5s]" />


          {/* CENTRAL eduS LOGO */}
            <div className="relative z-10 flex aspect-square w-[43%] items-center justify-center rounded-full border border-edus-gold/65 bg-[#14243C] shadow-[0_0_55px_rgba(197,164,109,0.15)]">

            <div className="absolute inset-[5%] rounded-full border border-white/15" />

            <div className="relative z-10 h-[68%] w-[68%] overflow-hidden rounded-full bg-white">
                <img
                src="/images/edus-logo.webp"
                alt="eduS circular logo"
                className="h-full w-full rounded-full object-cover object-center"
                />
            </div>

            </div>

          {/* FOUR FLOATING LEARNING CARDS */}
          {learningStages.map((stage) => {

            const Icon = stage.icon;

            return (
              <div
                key={stage.title}
                className={`absolute z-20 w-[43%] sm:w-[45%] ${stage.position}`}
                style={{
                  animation: `eduFloat 5s ease-in-out ${stage.delay} infinite`,
                }}
              >

                <div className="border border-edus-gold/25 bg-[#182A43]/95 p-3 shadow-[0_12px_35px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:border-edus-gold/70 hover:shadow-[0_12px_35px_rgba(197,164,109,0.10)] sm:p-4">

                  <div className="flex items-center gap-2 sm:gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-edus-gold/45 bg-edus-gold/10 sm:h-11 sm:w-11">

                      <Icon
                        size={19}
                        className="text-edus-gold sm:size-5"
                      />

                    </div>


                    <div className="min-w-0">

                      <p className="text-[8px] font-bold tracking-[1px] text-edus-gold sm:text-[10px] sm:tracking-[1.5px]">
                        {stage.title}
                      </p>

                      <p className="mt-1 text-[9px] leading-4 text-gray-300 sm:text-xs sm:leading-5">
                        {stage.subtitle}
                      </p>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}


          {/* SMALL ORBIT DETAILS */}
          <div className="pointer-events-none absolute left-[49%] top-[1%] h-2 w-2 rounded-full bg-edus-gold shadow-[0_0_15px_rgba(197,164,109,0.8)]" />

          <div className="pointer-events-none absolute bottom-[2%] left-[29%] h-1.5 w-1.5 rounded-full bg-white/70" />

        </div>

      </div>


      {/* BOTTOM GOLD ACCENT */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-edus-gold/60 to-transparent" />

    </section>
  );
}
