
import {
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Navigation,
  Mail,
} from "lucide-react";

const contacts = [
  {
    number: "9767375777",
    tel: "tel:+919767375777",
    whatsapp: "https://wa.me/919767375777",
  },
  {
    number: "8855889788",
    tel: "tel:+918855889788",
    whatsapp: "https://wa.me/918855889788",
  },
];

export default function Contact() {
  return (
    <main className="min-h-screen bg-edus-ivory">

      {/* PAGE INTRODUCTION */}
      <section className="bg-edus-ivory py-12 sm:py-16 md:py-20">

        <div className="site-container">

          <div className="mx-auto max-w-3xl text-center">

            <p className="section-label">
              GET IN TOUCH
            </p>

            <h1 className="section-heading mt-5">
              We'd love to
              <span className="italic text-[#A48755]">
                {" "}hear from you.
              </span>
            </h1>

            <div className="gold-divider mx-auto mt-7" />

            <p className="section-description mx-auto mt-7 max-w-2xl">
              Have questions about our courses or need more
              information? Get in touch with us through the
              contact details below.
            </p>

          </div>


          {/* CONTACT CARDS */}
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2">

            {/* PHONE CONTACT */}
            <div className="border border-edus-border bg-white p-7 shadow-sm sm:p-9">

              <div className="flex h-14 w-14 items-center justify-center bg-edus-navy text-edus-gold">
                <Phone size={26} />
              </div>

              <p className="mt-7 text-xs font-bold tracking-[2px] text-[#A48755]">
                CALL OR MESSAGE US
              </p>

              <h2 className="mt-3 font-display text-2xl font-semibold text-edus-navy sm:text-3xl">
                We're here to help.
              </h2>

              <p className="mt-3 text-sm leading-7 text-edus-muted">
                For any course-related enquiries, admissions
                or other information, feel free to contact us.
              </p>


              {/* PHONE NUMBERS */}
              <div className="mt-7 space-y-4">

                {contacts.map((contact) => (

                  <div
                    key={contact.number}
                    className="border border-edus-border p-4 transition-colors hover:border-edus-gold"
                  >

                    <p className="text-[10px] font-bold tracking-wider text-edus-muted">
                      CONTACT NUMBER
                    </p>

                    <p className="mt-2 break-all font-display text-2xl font-semibold text-edus-navy">
                      {contact.number}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3">

                      <a
                        href={contact.tel}
                        className="flex items-center justify-center gap-2 bg-edus-navy px-3 py-3 text-xs font-bold text-white transition-colors hover:bg-edus-gold hover:text-edus-navy"
                      >
                        <Phone size={15} />
                        CALL
                      </a>

                      <a
                        href={contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-edus-navy px-3 py-3 text-xs font-bold text-edus-navy transition-colors hover:border-edus-gold hover:bg-edus-ivory"
                      >
                        <MessageCircle size={15} />
                        MESSAGE
                      </a>

                    </div>

                  </div>

                ))}

              </div>

            </div>


            {/* OFFICE ADDRESS */}
            <div className="relative overflow-hidden bg-edus-navy p-7 text-white sm:p-9">

              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-edus-gold/15" />

              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-edus-gold/10" />

              <div className="relative z-10">

                <div className="flex h-14 w-14 items-center justify-center border border-edus-gold/50 bg-white/5 text-edus-gold">
                  <MapPin size={27} />
                </div>

                <p className="mt-7 text-xs font-bold tracking-[2px] text-edus-gold">
                  OUR OFFLINE LOCATION
                </p>

                <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                  Visit Our Office
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  You can also visit our offline office for
                  enquiries and further information.
                </p>


                {/* ADDRESS */}
                <div className="mt-8 border-t border-white/15 pt-7">

                  <div className="flex items-start gap-4">

                    <MapPin
                      size={22}
                      className="mt-1 shrink-0 text-edus-gold"
                    />

                    <div>

                      <p className="text-sm font-bold text-edus-gold">
                        Office of Saraswati Coaching Classes
                      </p>

                      <p className="mt-4 text-sm leading-8 text-gray-200">
                        Near Havelles Gallery,
                        <br />
                        Opposite to Hero Honda Showroom,
                        <br />
                        Ring Road, Warud – 444906,
                        <br />
                        Amravati, Maharashtra.
                      </p>

                    </div>

                  </div>

                </div>


                <div className="mt-9 border-t border-white/15 pt-6">

                  <p className="text-xs leading-7 text-gray-300">
                    For any queries, please call or message us
                    at the contact numbers provided.
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Office+of+Saraswati+Coaching+Classes+Near+Havelles+Gallery+Ring+Road+Warud+444906+Amravati+Maharashtra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-3 bg-edus-gold px-5 py-4 text-xs font-extrabold tracking-wide text-edus-navy transition-colors hover:bg-edus-goldLight"
                  >
                    VIEW LOCATION
                    <Navigation size={16} />
                    <ArrowUpRight size={15} />
                  </a>

                </div>

              </div>

            </div>

          </div>


          {/* ENQUIRY MESSAGE */}
          <div className="mx-auto mt-12 max-w-5xl border border-edus-gold/30 bg-white px-6 py-9 text-center sm:px-10">

            <MessageCircle
              size={30}
              className="mx-auto text-[#A48755]"
            />

            <h2 className="mt-5 font-display text-2xl font-semibold text-edus-navy sm:text-3xl">
              Have a question?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-edus-muted">
              For any queries, please call or message us at
              the provided contact numbers.
            </p>

            <div className="mx-auto mt-5 h-px max-w-24 bg-edus-gold" />

            <p
              lang="mr"
              className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-8 text-edus-navy sm:text-lg"
            >
              कोणत्याही चौकशीसाठी, कृपया दिलेल्या संपर्क
              क्रमांकांवर फोन करा किंवा संदेश पाठवा.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
