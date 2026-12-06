
import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: "physics",
    subject: "PHYSICS",
    title: "Class 12 Physics",
    board: "Maharashtra State Board",
    description:
      "Explore structured learning designed to strengthen your understanding of Physics concepts.",
    chapters: "Subject-wise learning",
    icon: "P",
  },
  {
    id: "chemistry",
    subject: "CHEMISTRY",
    title: "Class 12 Chemistry",
    board: "Maharashtra State Board",
    description:
      "Build your understanding of Chemistry through focused and organised subject preparation.",
    chapters: "Subject-wise learning",
    icon: "C",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="section-padding bg-brand-grey">

      <div className="container-width">

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-14">

          <div>
            <p className="text-brand-gold font-bold tracking-[3px] text-xs uppercase">
              EXPLORE OUR PROGRAMS
            </p>

            <h2 className="heading-font text-4xl sm:text-5xl text-brand-navy mt-5">
              Courses designed
              <br />
              for your goals.
            </h2>

            <div className="gold-line mt-6" />
          </div>

          <p className="text-brand-muted text-sm leading-7 max-w-sm">
            Explore our subject-wise courses for Class 12
            Maharashtra State Board students.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {courses.map((course) => (

            <div
              key={course.id}
              className="group bg-white shadow-card hover:shadow-premium transition-all duration-300"
            >

              {/* COURSE BANNER */}
              <div className="relative bg-brand-navy overflow-hidden min-h-[225px] p-8 flex items-center justify-between">

                <div className="absolute right-0 top-0 w-64 h-64 border border-white/10 rounded-full translate-x-1/3 -translate-y-1/3" />

                <div className="absolute right-12 bottom-[-70px] w-48 h-48 border border-brand-gold/20 rounded-full" />

                <div className="relative z-10">

                  <p className="text-brand-gold text-[10px] font-bold tracking-[3px]">
                    CLASS 12 • HSC
                  </p>

                  <h3 className="heading-font text-3xl sm:text-4xl text-white mt-4">
                    {course.subject}
                  </h3>

                  <p className="text-gray-300 text-xs mt-3">
                    {course.board}
                  </p>

                </div>

                <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-brand-gold/40 flex items-center justify-center">
                  <span className="heading-font text-6xl text-brand-gold">
                    {course.icon}
                  </span>
                </div>

              </div>

              {/* COURSE DETAILS */}
              <div className="p-7 sm:p-9">

                <div className="flex items-center gap-2 text-brand-gold text-xs font-bold tracking-wider">
                  <GraduationCap size={17} />
                  SUBJECT-WISE COURSE
                </div>

                <h3 className="text-brand-navy text-2xl font-bold mt-4">
                  {course.title}
                </h3>

                <p className="text-brand-muted text-sm leading-7 mt-4">
                  {course.description}
                </p>

                <div className="border-t border-gray-100 mt-7 pt-5 flex items-center justify-between">

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <BookOpen size={16} />
                    {course.chapters}
                  </div>

                  <Link
                    to={`/courses/${course.id}`}
                    className="flex items-center gap-2 text-brand-navy text-xs font-bold hover:text-[#A48755] transition-colors"
                  >
                    VIEW DETAILS
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

        <div className="text-center mt-12">

          <Link
            to="/courses"
            className="inline-flex items-center gap-3 border border-brand-navy text-brand-navy px-7 py-4 text-xs font-bold hover:bg-brand-navy hover:text-white transition-all"
          >
            VIEW ALL COURSES
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

    </section>
  );
}
