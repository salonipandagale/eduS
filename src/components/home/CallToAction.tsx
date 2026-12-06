
import { ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section className="bg-brand-navy relative overflow-hidden py-20">

      <div className="absolute right-0 top-0 w-96 h-96 border border-white/10 rounded-full translate-x-1/3 -translate-y-1/3" />

      <div className="absolute left-0 bottom-0 w-72 h-72 border border-brand-gold/10 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="container-width relative z-10">

        <div className="max-w-3xl mx-auto text-center">

          <div className="w-14 h-14 rounded-full border border-brand-gold/40 flex items-center justify-center mx-auto mb-7">
            <GraduationCap size={27} className="text-brand-gold" />
          </div>

          <p className="text-brand-gold text-xs font-bold tracking-[3px] uppercase">
            YOUR NEXT CHAPTER
          </p>

          <h2 className="heading-font text-white text-4xl sm:text-5xl lg:text-6xl mt-5 leading-tight">
            Your future begins
            <br />
            with a step forward.
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-8 mt-7 max-w-xl mx-auto">
            Explore the learning opportunities at eduS
            and take a confident step towards your academic goals.
          </p>

          <Link
            to="/courses"
            className="premium-button mt-9"
          >
            EXPLORE OUR COURSES
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>

    </section>
  );
}
