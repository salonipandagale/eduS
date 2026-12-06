
import { Link } from "react-router-dom";
import {
  Youtube,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  GraduationCap,
} from "lucide-react";

const contacts = [
  {
    number: "9767375777",
    display: "97673 75777",
  },
  {
    number: "8855889788",
    display: "88558 89788",
  },
];

const youtubeUrl =
  "https://youtube.com/@saraswaticoachingclasses-ns3ov?si=UMwUdCaEzvBC3AzD";

const address =
  "Office of Saraswati Coaching Classes, Near Havells Gallery, opposite Hero Honda Showroom, Ring Road, Warud – 444906, Amravati, Maharashtra.";

export default function Footer() {
  return (
    <footer className="bg-[#0B1525] text-white">

      <div className="site-container pt-16 pb-7 sm:pt-20">

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div>

            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-3"
              aria-label="eduS Home"
            >

              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-white p-1.5">
                <img
                  src="/images/edus-logo.webp"
                  alt="eduS Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  eduS
                </h2>

                <p className="mt-1 text-[9px] font-bold uppercase tracking-[2px] text-edus-gold">
                  Learn. Grow. Achieve.
                </p>
              </div>

            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              An online education initiative focused on
              structured learning and exam preparation for
              Class 12 Maharashtra Board and MHT-CET aspirants.
            </p>

            <p className="mt-5 text-xs leading-6 text-gray-500">
              Continuing the educational legacy of
              Saraswati Coaching Classes in a new digital chapter.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Saraswati Coaching Classes on YouTube"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-gray-300 transition-all duration-300 hover:border-edus-gold hover:text-edus-gold"
              >
                <Youtube size={19} />
              </a>

            </div>

          </div>


          {/* QUICK LINKS */}
          <div>

            <h3 className="text-sm font-bold tracking-wide">
              QUICK LINKS
            </h3>

            <div className="mb-6 mt-4 h-[2px] w-9 bg-edus-gold" />

            <div className="flex flex-col gap-4 text-sm text-gray-400">

              <Link
                to="/"
                className="transition-colors hover:text-edus-gold"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="transition-colors hover:text-edus-gold"
              >
                About Us
              </Link>

              <Link
                to="/courses"
                className="transition-colors hover:text-edus-gold"
              >
                Our Courses
              </Link>

              <Link
                to="/results"
                className="transition-colors hover:text-edus-gold"
              >
                Student Results
              </Link>

              <Link
                to="/contact"
                className="transition-colors hover:text-edus-gold"
              >
                Contact Us
              </Link>

            </div>

          </div>


          {/* OUR COURSES */}
          <div>

            <h3 className="text-sm font-bold tracking-wide">
              OUR COURSES
            </h3>

            <div className="mb-6 mt-4 h-[2px] w-9 bg-edus-gold" />

            <div className="flex flex-col gap-5 text-sm">

              <Link
                to="/courses"
                className="group flex items-start gap-3 text-gray-400 transition-colors hover:text-edus-gold"
              >
                <GraduationCap
                  size={18}
                  className="mt-0.5 shrink-0 text-edus-gold"
                />

                <span>
                  Class 12 Mathematics
                  <span className="mt-1 block text-xs text-gray-500">
                    Maharashtra Board + MHT-CET
                  </span>
                </span>
              </Link>

              <Link
                to="/courses"
                className="group flex items-start gap-3 text-gray-400 transition-colors hover:text-edus-gold"
              >
                <GraduationCap
                  size={18}
                  className="mt-0.5 shrink-0 text-edus-gold"
                />

                <span>
                  Class 12 Physics
                  <span className="mt-1 block text-xs text-gray-500">
                    Maharashtra Board + MHT-CET
                  </span>
                </span>
              </Link>

              <Link
                to="/courses"
                className="group flex items-start gap-3 text-gray-400 transition-colors hover:text-edus-gold"
              >
                <GraduationCap
                  size={18}
                  className="mt-0.5 shrink-0 text-edus-gold"
                />

                <span>
                  Mathematics + Physics
                  <span className="mt-1 block text-xs text-gray-500">
                    Special Combo Pack
                  </span>
                </span>
              </Link>

            </div>

          </div>


          {/* CONTACT INFORMATION */}
          <div>

            <h3 className="text-sm font-bold tracking-wide">
              GET IN TOUCH
            </h3>

            <div className="mb-6 mt-4 h-[2px] w-9 bg-edus-gold" />

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have questions about our courses?
              Call or message us. We will be happy to help.
            </p>

            {/* PHONE NUMBERS */}
            <div className="space-y-4">

              {contacts.map((contact) => (
                <div
                  key={contact.number}
                  className="flex flex-wrap items-center gap-3"
                >

                  <Phone
                    size={17}
                    className="shrink-0 text-edus-gold"
                  />

                  <a
                    href={`tel:${contact.number}`}
                    className="text-sm font-semibold text-gray-200 transition-colors hover:text-edus-gold"
                  >
                    {contact.display}
                  </a>

                  <a
                    href={`https://wa.me/91${contact.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${contact.display} on WhatsApp`}
                    className="ml-auto flex h-8 w-8 items-center justify-center border border-white/15 text-gray-400 transition-colors hover:border-edus-gold hover:text-edus-gold"
                  >
                    <MessageCircle size={15} />
                  </a>

                </div>
              ))}

            </div>

            {/* CONTACT PAGE LINK */}
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-edus-gold transition-colors hover:text-white"
            >
              Contact eduS
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>


        {/* OFFICE ADDRESS */}
        <div className="flex flex-col gap-4 border-b border-white/10 py-8 sm:flex-row sm:items-start">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-edus-gold/30 bg-edus-gold/10 text-edus-gold">
            <MapPin size={21} />
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              OFFLINE OFFICE – SARASWATI COACHING CLASSES
            </h3>

            <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-400">
              {address}
            </p>
          </div>

        </div>


        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-gray-500">
            © {new Date().getFullYear()} eduS. All rights reserved.
          </p>

          <p className="text-[10px] font-bold tracking-[2px] text-edus-gold">
            LEARN. GROW. ACHIEVE.
          </p>

        </div>

      </div>

    </footer>
  );
}
