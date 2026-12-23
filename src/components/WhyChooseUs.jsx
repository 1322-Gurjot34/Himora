import { ShieldCheck, Compass, Headset, RefreshCw, ArrowRight } from 'lucide-react'

const FEATURES = [
  {
    icon: Compass,
    title: 'Rooted in Himachal',
    desc: 'Planned locally from our Shimla & Rishikesh desks — real road timings, honest stays, and hidden valley stops.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Stays & Cabs',
    desc: 'Hand-inspected mountain hotels, boutique homestays, and veteran hill drivers comfortable on every hairpin bend.',
  },
  {
    icon: RefreshCw,
    title: 'Flexible Date Changes',
    desc: 'Plans shift? Reschedule up to 7 days before departure with zero penalty on eligible packages.',
  },
  {
    icon: Headset,
    title: '24/7 On-Trip Support',
    desc: 'Dedicated trip captain and live WhatsApp coordination from pickup hub until you reach home safely.',
  },
]

export default function WhyChooseUs({ onOpenCustomTrip }) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
            The Himora Promise
          </p>
          <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-tight text-[#141414]">
            Why Travelers Choose Us
          </h2>
        </div>

        <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-[22px] bg-[#F7F6F4] p-6 border border-[#ECE9E4] hover:border-[#E9641B]/40 transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#FFF1E8] flex items-center justify-center text-[#E9641B]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 text-[17px] font-extrabold text-[#141414]">{title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5D5D5D]">{desc}</p>
            </div>
          ))}
        </div>

        {/* Clean warm CTA banner */}
        <div className="mt-12 rounded-[26px] bg-gradient-to-r from-[#E9641B] to-[#C84E0E] p-7 sm:p-10 lg:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-[24px] sm:text-[30px] font-extrabold leading-tight">
              Planning a family reunion, honeymoon, or corporate offsite?
            </h3>
            <p className="mt-2 text-[14.5px] text-white/90">
              Tell us your dates, budget, and dream spots across Himachal or Uttarakhand — we’ll
              craft a tailored day-by-day quote within 4 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCustomTrip}
            className="inline-flex items-center justify-center gap-2 shrink-0 rounded-2xl bg-white px-6 py-3.5 text-[14px] font-bold text-[#141414] hover:bg-[#FFF5EE] hover:text-[#E9641B] transition cursor-pointer"
          >
            Request Custom Itinerary
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
