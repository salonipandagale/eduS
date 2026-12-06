
import {
  Wallet,
  Languages,
  GraduationCap,
  Target,
  BookOpen,
  Trophy,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    icon: Wallet,
    title: "Affordable Education",
    description:
      "Quality learning should be accessible to everyone. We aim to make focused online education available at student-friendly prices.",
    theme: "dark",
  },
  {
    number: "02",
    icon: Languages,
    title: "Learn in Marathi",
    description:
      "Learning becomes more comfortable when concepts are explained in a familiar language. Marathi-friendly teaching for better understanding.",
    theme: "light",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Experienced Guidance",
    description:
      "Learn with guidance from experienced educators who focus on building strong concepts and clearing doubts.",
    theme: "light",
  },
  {
    number: "04",
    icon: Target,
    title: "Exam-Oriented Learning",
    description:
      "Focused preparation aligned with Class 12 Maharashtra Board and MHT CET learning requirements.",
    theme: "dark",
  },
  {
    number: "05",
    icon: BookOpen,
    title: "Structured Courses",
    description:
      "Organised subject-wise learning that helps students follow a clear path through their preparation.",
    theme: "dark",
  },
  {
    number: "06",
    icon: Trophy,
    title: "Aiming for Better Results",
    description:
      "We believe in consistent preparation, conceptual clarity and helping every student work towards their academic goals.",
    theme: "light",
  },
];

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-edus-ivory py-20 md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="absolute -top-40 -right-40 w-[450px] h-[450px] rounded-full border border-edus-gold/10 pointer-events-none" />

      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full border border-edus-navy/5 pointer-events-none" />

      <div className="site-container relative z-10">

        {/* INTRODUCTION */}
        <div className="max-w-4xl mx-auto text-center">

          <div className="flex justify-center items-center gap-3 mb-6">

            <div className="w-8 h-[2px] bg-edus-gold" />

            <span className="section-label">
              GET TO KNOW eduS
            </span>

            <div className="w-8 h-[2px] bg-edus-gold" />

          </div>

          <h2 className="section-heading leading-tight">
            Education that opens doors.
            <br className="hidden sm:block" />
            <span className="text-[#A48755] italic">
              Learning that moves you forward.
            </span>
          </h2>

          <div className="gold-divider mx-auto mt-7" />

          <p className="section-description max-w-3xl mx-auto mt-8">
            eduS is an online education initiative dedicated to making
            quality learning more accessible, engaging and meaningful.
            With a focus on Class 12 Maharashtra Board and MHT CET
            preparation, we bring together structured courses,
            concept-focused teaching and student-friendly learning
            experiences to help learners move closer to their goals.
          </p>

          <p className="text-edus-navy text-sm font-semibold mt-5">
            Rooted in the legacy of Saraswati Coaching Classes,
            moving forward with eduS.
          </p>

        </div>


        {/* FEATURE HEADING */}
        <div className="mt-20 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">

          <div>

            <p className="section-label">
              THE eduS DIFFERENCE
            </p>

            <h3 className="font-display text-3xl sm:text-4xl text-edus-navy mt-4">
              What makes learning
              <span className="text-[#A48755] italic"> better?</span>
            </h3>

          </div>

          <p className="text-edus-muted text-sm leading-7 max-w-sm">
            Thoughtful teaching, accessible learning and a
            student-first approach at every step.
          </p>

        </div>


        {/* SIX FEATURE CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

          {features.map((feature, index) => {

            const Icon = feature.icon;
            const isDark = feature.theme === "dark";

            return (

              <div
                key={feature.number}
                className={`about-feature-card about-float-${index + 1} relative min-h-[255px] p-7 sm:p-8 group transition-all duration-300 ${
                  isDark
                    ? "bg-edus-navy text-white"
                    : "bg-white text-edus-navy border border-edus-border"
                }`}
              >

                {/* TOP ROW */}
                <div className="flex items-center justify-between">

                  <div className={`w-14 h-14 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                    isDark
                      ? "bg-white/10"
                      : "bg-edus-ivory"
                  }`}>

                    <Icon
                      size={27}
                      strokeWidth={1.6}
                      className="text-edus-gold"
                    />

                  </div>

                  <span className={`font-display text-3xl ${
                    isDark ? "text-white/20" : "text-edus-gold/50"
                  }`}>
                    {feature.number}
                  </span>

                </div>


                {/* CARD CONTENT */}
                <h4 className="text-lg font-bold mt-7">
                  {feature.title}
                </h4>

                <p className={`text-sm leading-7 mt-3 ${
                  isDark ? "text-gray-300" : "text-edus-muted"
                }`}>
                  {feature.description}
                </p>


                {/* BOTTOM ACCENT */}
                <div className={`absolute bottom-0 left-0 h-[3px] w-12 bg-edus-gold transition-all duration-300 group-hover:w-full`} />

              </div>

            );

          })}

        </div>


        {/* ABOUT PAGE LINK */}
        <div className="mt-14 text-center">

          <Link
            to="/about"
            className="inline-flex items-center gap-3 text-edus-navy border-b border-edus-gold pb-3 text-xs font-extrabold tracking-wide hover:text-[#A48755] transition-colors"
          >

            DISCOVER THE eduS STORY

            <ArrowUpRight size={17} />

          </Link>

        </div>

      </div>

    </section>
  );
}
