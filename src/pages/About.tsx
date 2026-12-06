
import {
  Wallet,
  Languages,
  GraduationCap,
  Target,
  BookOpen,
  Trophy,
  ArrowRight,
  Heart,
  Lightbulb,
  Youtube,
  ExternalLink,
} from "lucide-react";

import { Link } from "react-router-dom";

const YOUTUBE_URL =
  "https://youtube.com/@saraswaticoachingclasses-ns3ov?si=UMwUdCaEzvBC3AzD";

const features = [
  {
    icon: Wallet,
    title: "Affordable Education",
    description:
      "We believe quality education should be accessible. Our aim is to offer valuable learning experiences at student-friendly prices.",
  },
  {
    icon: Languages,
    title: "Marathi-Friendly Learning",
    description:
      "Understanding concepts becomes easier when explained in a familiar language. We value comfortable and accessible learning.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Educators",
    description:
      "Learn through the guidance of knowledgeable educators who focus on conceptual clarity and effective teaching.",
  },
  {
    icon: Target,
    title: "Exam-Focused Preparation",
    description:
      "Our learning approach is aligned with Class 12 Maharashtra Board and MHT CET preparation requirements.",
  },
  {
    icon: BookOpen,
    title: "Structured Courses",
    description:
      "Organised subject-wise courses help students follow a clear learning path and prepare systematically.",
  },
  {
    icon: Trophy,
    title: "Student Achievement",
    description:
      "We encourage consistent effort, strong fundamentals and continuous progress towards academic goals.",
  },
];

export default function About() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-edus-navy text-white">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -left-40 -bottom-60 h-[500px] w-[500px] rounded-full border border-edus-gold/10" />

        <div className="site-container relative z-10 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="section-label !text-edus-gold">
              THE STORY BEHIND eduS
            </p>

            <h1 className="mt-7 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              A legacy of learning.
              <br />
              <span className="italic text-edus-gold">
                A future of possibilities.
              </span>
            </h1>

            <div className="mx-auto mt-9 h-[3px] w-16 bg-edus-gold" />

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-gray-300 sm:text-base">
              The journey of Saraswati Coaching Classes continues
              in a new digital chapter — eduS. Bringing meaningful
              learning experiences closer to students through online education.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-edus-gold to-transparent" />
      </section>


      {/* WHO WE ARE */}
      <section className="section-space bg-edus-ivory">
        <div className="site-container">
          <div className="grid items-center gap-14 lg:grid-cols-2">

            <div>
              <p className="section-label">WHO WE ARE</p>

              <h2 className="section-heading mt-5">
                Education that makes
                <span className="italic text-[#A48755]">
                  {" "}a difference.
                </span>
              </h2>

              <div className="gold-divider mt-7" />

              <p className="section-description mt-7">
                eduS is an online education initiative focused on
                providing structured, accessible and engaging learning
                experiences for students.
              </p>

              <p className="section-description mt-4">
                With a focus on Class 12 Maharashtra State Board and
                MHT CET preparation, we aim to help students strengthen
                their understanding, approach their studies with
                confidence and work towards their academic ambitions.
              </p>

              <p className="mt-6 text-sm font-semibold text-edus-navy">
                Our belief is simple: every student deserves the
                opportunity to learn better.
              </p>
            </div>


            {/* EDU S BRAND CARD */}
            <div className="relative">
              <div className="absolute -right-4 -top-4 h-full w-full border border-edus-gold/50" />

              <div className="relative bg-edus-navy px-8 py-10 text-white sm:px-11 sm:py-12">
                <Heart size={34} className="text-edus-gold" />

                <p className="mt-8 text-[10px] font-bold tracking-[3px] text-edus-gold">
                  OUR ROOTS
                </p>

                <h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                  Saraswati Coaching Classes
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-300">
                  Built upon the educational journey of Saraswati
                  Coaching Classes, eduS represents a new way of
                  reaching learners through digital education.
                </p>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="font-display text-2xl italic text-edus-gold">
                    The legacy continues.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* FEATURES */}
      <section className="section-space bg-white">
        <div className="site-container">

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">THE eduS DIFFERENCE</p>

            <h2 className="section-heading mt-5">
              What makes learning
              <span className="italic text-[#A48755]">
                {" "}better?
              </span>
            </h2>

            <div className="gold-divider mx-auto mt-6" />

            <p className="section-description mt-6">
              A student-first approach built around accessible education,
              thoughtful teaching and focused preparation.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const dark = index === 0 || index === 3 || index === 4;

              return (
                <div
                  key={feature.title}
                  className={`about-feature-card about-float-${index + 1} group relative min-h-[250px] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    dark
                      ? "bg-edus-navy text-white"
                      : "bg-edus-ivory text-edus-navy"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={30}
                      className="text-edus-gold transition-transform duration-300 group-hover:scale-110"
                    />

                    <span
                      className={`font-display text-3xl ${
                        dark ? "text-white/20" : "text-edus-gold/50"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-7 ${
                      dark ? "text-gray-300" : "text-edus-muted"
                    }`}
                  >
                    {feature.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[3px] w-12 bg-edus-gold transition-all duration-300 group-hover:w-full" />
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* SARASWATI COACHING CLASSES LEGACY */}
      <section className="relative overflow-hidden bg-edus-ivory py-20 md:py-28">
        <div className="site-container">

          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">OUR ROOTS. OUR JOURNEY.</p>

            <h2 className="section-heading mt-5">
              A legacy that continues
              <span className="italic text-[#A48755]">
                {" "}with eduS.
              </span>
            </h2>

            <div className="gold-divider mx-auto mt-6" />
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl items-center gap-10 overflow-hidden border border-edus-border bg-white shadow-sm md:grid-cols-2">

            {/* LOCAL SARASWATI LOGO */}
            <div className="flex min-h-[300px] items-center justify-center bg-white p-8 sm:p-12">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Saraswati Coaching Classes YouTube channel"
                className="group block w-full max-w-[340px]"
              >
                <img
                  src="/images/saraswati-logo.jpeg"
                  alt="Saraswati Coaching Classes logo"
                  className="mx-auto max-h-[260px] w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            </div>

            {/* LEGACY INFORMATION */}
            <div className="bg-edus-navy px-8 py-12 text-white sm:px-10">
              <p className="text-[10px] font-bold tracking-[3px] text-edus-gold">
                SARASWATI COACHING CLASSES
              </p>

              <h3 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                The legacy continues.
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-300">
                The journey of Saraswati Coaching Classes continues
                in a new digital chapter — eduS.
              </p>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 border border-edus-gold px-6 py-4 text-xs font-bold tracking-wider text-edus-gold transition-all duration-300 hover:bg-edus-gold hover:text-edus-navy"
              >
                <Youtube size={19} />
                VISIT YOUTUBE CHANNEL
                <ExternalLink size={15} />
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* VISION */}
      <section className="relative overflow-hidden bg-edus-navy py-20 text-white md:py-28">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />

        <div className="site-container relative z-10 max-w-4xl text-center">
          <Lightbulb size={38} className="mx-auto text-edus-gold" />

          <p className="section-label mt-6 !text-edus-gold">
            OUR VISION
          </p>

          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-5xl">
            Making meaningful education
            <span className="italic text-edus-gold">
              {" "}accessible to every learner.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-300">
            We aspire to create a learning environment where
            students can understand better, prepare confidently
            and pursue their ambitions with determination.
          </p>

          <Link to="/courses" className="btn-gold mt-9">
            EXPLORE OUR COURSES
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
