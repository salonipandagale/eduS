
import { Link } from "react-router-dom";
import {
  Youtube,
  Instagram,
  Mail,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B1525] text-white pt-16 pb-7">

      <div className="container-width">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* BRAND */}
          <div>

            <div className="flex items-center gap-3 mb-6">

              <div className="bg-white rounded-full w-[65px] h-[65px] p-1.5">
                <img
                  src="/images/edus-logo.webp"
                  alt="eduS Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-white text-2xl font-extrabold">
                  eduS
                </h2>
                <p className="text-brand-gold text-[9px] tracking-[2px] uppercase">
                  Learn. Grow. Achieve.
                </p>
              </div>

            </div>

            <p className="text-gray-400 text-sm leading-7 max-w-xs">
              An online education initiative focused on
              making quality learning accessible to
              Maharashtra Board students and MHT CET aspirants.
            </p>

            <div className="flex items-center gap-4 mt-7">

              <a
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold transition-all"
              >
                <Youtube size={18} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold transition-all"
              >
                <Instagram size={18} />
              </a>

              <a
                href="mailto:contact@edus.in"
                aria-label="Email"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-gray-300 hover:text-brand-gold hover:border-brand-gold transition-all"
              >
                <Mail size={18} />
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">
              QUICK LINKS
            </h3>

            <div className="w-8 h-[2px] bg-brand-gold mb-6" />

            <div className="flex flex-col gap-4 text-sm text-gray-400">

              <Link to="/" className="hover:text-brand-gold transition-colors">
                Home
              </Link>

              <Link to="/about" className="hover:text-brand-gold transition-colors">
                About Us
              </Link>

              <Link to="/courses" className="hover:text-brand-gold transition-colors">
                Our Courses
              </Link>

              <Link to="/results" className="hover:text-brand-gold transition-colors">
                Student Results
              </Link>

              <Link to="/contact" className="hover:text-brand-gold transition-colors">
                Contact Us
              </Link>

            </div>
          </div>

          {/* COURSES */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">
              OUR COURSES
            </h3>

            <div className="w-8 h-[2px] bg-brand-gold mb-6" />

            <div className="flex flex-col gap-4 text-sm text-gray-400">

              <Link to="/courses/physics" className="hover:text-brand-gold transition-colors">
                Class 12 Physics
              </Link>

              <Link to="/courses/chemistry" className="hover:text-brand-gold transition-colors">
                Class 12 Chemistry
              </Link>

              <Link to="/courses" className="hover:text-brand-gold transition-colors">
                Maharashtra Board
              </Link>

              <Link to="/courses" className="hover:text-brand-gold transition-colors">
                MHT CET
              </Link>

            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-bold text-sm mb-7">
              GET IN TOUCH
            </h3>

            <div className="w-8 h-[2px] bg-brand-gold mb-6" />

            <p className="text-gray-400 text-sm leading-7 mb-6">
              Have questions about our courses?
              Reach out to us and we will be happy to help.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-brand-gold text-sm font-semibold hover:text-white transition-colors"
            >
              Contact eduS
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} eduS. All rights reserved.
          </p>

          <p className="text-brand-gold text-xs tracking-wider">
            LEARN. GROW. ACHIEVE.
          </p>

        </div>

      </div>

    </footer>
  );
}
