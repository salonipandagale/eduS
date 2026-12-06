
import { ArrowUpRight, PlayCircle, Youtube } from "lucide-react";

const demoVideos = [
  {
    id: "demo-1",
    title: "Physics – Free Demo Lecture",
    subject: "CLASS 12 PHYSICS",
    description: "Get a glimpse of the eduS teaching experience.",
    youtubeId: "",
  },
  {
    id: "demo-2",
    title: "Chemistry – Free Demo Lecture",
    subject: "CLASS 12 CHEMISTRY",
    description: "Explore how we approach subject-wise learning.",
    youtubeId: "",
  },
];

export default function DemoLectures() {
  return (
    <section className="section-padding bg-white">

      <div className="container-width">

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-brand-gold font-bold tracking-[3px] text-xs uppercase">
            EXPERIENCE eduS
          </p>

          <h2 className="heading-font text-4xl sm:text-5xl text-brand-navy mt-5">
            See how we teach.
          </h2>

          <div className="gold-line mx-auto mt-6" />

          <p className="text-brand-muted text-sm leading-7 mt-6">
            Explore our free demo lectures and experience
            our approach to teaching before choosing a course.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {demoVideos.map((video) => (

            <div
              key={video.id}
              className="border border-gray-100 shadow-card overflow-hidden"
            >

              <div className="bg-brand-navy aspect-video flex items-center justify-center relative">

                <div className="absolute inset-0 bg-gradient-to-br from-brand-navyLight to-brand-navy" />

                <div className="relative z-10 text-center">

                  <div className="w-16 h-16 rounded-full border border-brand-gold/60 flex items-center justify-center mx-auto">
                    <PlayCircle size={35} className="text-brand-gold" />
                  </div>

                  <p className="text-white font-semibold mt-5 text-lg">
                    eduS
                  </p>

                  <p className="text-brand-gold text-[10px] tracking-[3px] mt-2">
                    FREE DEMO LECTURE
                  </p>

                </div>

              </div>

              <div className="p-6">

                <p className="text-brand-gold text-[10px] font-bold tracking-[2px]">
                  {video.subject}
                </p>

                <h3 className="text-brand-navy text-xl font-bold mt-3">
                  {video.title}
                </h3>

                <p className="text-brand-muted text-sm mt-3">
                  {video.description}
                </p>

                <a
                  href={video.youtubeId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : "https://www.youtube.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-navy text-xs font-bold mt-6 hover:text-[#A48755]"
                >
                  <Youtube size={17} />
                  {video.youtubeId ? "WATCH ON YOUTUBE" : "YOUTUBE LINK TO BE ADDED"}
                  <ArrowUpRight size={15} />
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
