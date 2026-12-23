import { Star, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/travelData'

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F7F6F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
              Traveler Stories
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-tight text-[#141414]">
              Loved Across India
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 border border-[#E8E5E0] self-start">
            <div className="flex items-center gap-0.5 text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-[13px] font-bold text-[#141414]">4.9 / 5</span>
            <span className="text-[12.5px] text-[#666666]">from 1,800+ reviews</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-[22px] bg-white p-6 border border-[#ECE9E4] shadow-[0_4px_18px_rgba(20,20,20,0.03)] flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-[#E9641B]/30" />
                <div className="mt-3 flex items-center gap-0.5 text-[#F59E0B]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#3E3E3E]">“{item.quote}”</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EDE8]">
                <p className="text-[14px] font-bold text-[#141414]">{item.name}</p>
                <p className="text-[12px] text-[#666666]">
                  {item.city} · <span className="text-[#E9641B] font-medium">{item.trip}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
