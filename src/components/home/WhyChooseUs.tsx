
import {
  BookOpen,
  GraduationCap,
  Target,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Focused Guidance",
    description:
      "Learn through thoughtfully structured courses designed around your academic goals.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Structured Learning",
    description:
      "Follow an organised learning journey with subject-oriented content and clear concepts.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Conceptual Clarity",
    description:
      "Build a stronger understanding of important topics through dedicated learning resources.",
  },
  {
    number: "04",
    icon: Target,
    title: "Exam-Oriented Approach",
    description:
      "Prepare with focused learning designed around Maharashtra Board and MHT CET.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">

      <div className="container-width">

        <div className="max-w-2xl mx-auto text-center mb-16">

          <p className="text-brand-gold font-bold tracking-[3px] text-xs uppercase">
            THE eduS APPROACH
          </p>

          <h2 className="heading-font text-4xl sm:text-5xl text-brand-navy mt-5">
            Learning with a
            <span className="italic text-[#A48755]"> purpose.</span>
          </h2>

          <div className="gold-line mx-auto mt-6" />

          <p className="text-brand-muted leading-7 mt-6 text-sm sm:text-base">
            We believe that meaningful learning begins with
            strong concepts, structured preparation and the
            right guidance.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group border border-gray-100 p-7 bg-white hover:shadow-premium hover:-translate-y-2 transition-all duration-300"
              >

                <div className="flex justify-between items-center">

                  <div className="w-14 h-14 bg-brand-grey flex items-center justify-center group-hover:bg-brand-navy transition-colors">
                    <Icon
                      size={27}
                      className="text-brand-navy group-hover:text-brand-gold transition-colors"
                    />
                  </div>

                  <span className="text-brand-gold text-sm font-bold">
                    {feature.number}
                  </span>

                </div>

                <h3 className="text-brand-navy text-lg font-bold mt-8">
                  {feature.title}
                </h3>

                <p className="text-brand-muted text-sm leading-7 mt-4">
                  {feature.description}
                </p>

                <div className="w-9 h-[2px] bg-brand-gold mt-7 group-hover:w-16 transition-all" />

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
