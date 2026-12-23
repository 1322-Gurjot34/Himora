import { useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { saveNewsletterSubscriber } from '../lib/supabase'

export default function Footer({ onFilterState, onNotify }) {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim() || submitting) return
    setSubmitting(true)
    try {
      const result = await saveNewsletterSubscriber(email)
      if (result.alreadySubscribed) {
        onNotify('You are already subscribed to seasonal mountain alerts!')
      } else {
        onNotify('Subscribed to seasonal mountain deals!')
      }
      setEmail('')
    } catch (err) {
      onNotify(err?.message || 'Could not subscribe right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer className="bg-[#141414] text-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <a href="#home" className="font-script text-[36px] leading-none text-white">
              Himora
            </a>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-white/65">
              Himachal-born travel collective curating memorable journeys across Himachal Pradesh
              and Uttarakhand for travelers from every corner of India.
            </p>
            <p className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/70">
              Inquiries &amp; Bookings Powered by Supabase
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-white/50">Himachal</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
              {['Spiti Valley', 'Manali & Solang', 'Shimla & Kufri', 'Dharamshala', 'Kasol & Tosh', 'Dalhousie'].map(
                (place) => (
                  <li key={place}>
                    <a
                      href="#tours"
                      onClick={() => onFilterState('Himachal Pradesh')}
                      className="hover:text-[#FF9E66] transition"
                    >
                      {place}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-white/50">
              Uttarakhand
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
              {['Nainital & Bhimtal', 'Rishikesh', 'Kedarnath Yatra', 'Mussoorie & Landour', 'Auli & Chopta', 'Jim Corbett'].map(
                (place) => (
                  <li key={place}>
                    <a
                      href="#tours"
                      onClick={() => onFilterState('Uttarakhand')}
                      className="hover:text-[#FF9E66] transition"
                    >
                      {place}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[12px] font-bold uppercase tracking-wider text-white/50">
              Seasonal Alerts
            </p>
            <p className="mt-4 text-[13.5px] text-white/75 leading-relaxed">
              Get early-bird Spiti road opening dates, snowfall alerts, and weekend package drops.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 min-w-0 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-[13.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-[#E9641B]"
              />
              <button
                type="submit"
                disabled={submitting}
                aria-label="Subscribe"
                className="shrink-0 rounded-xl bg-[#E9641B] px-4 py-2.5 text-white hover:bg-[#D35512] disabled:opacity-65 transition cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-white/50">
          <p>© 2026 Himora Travels (Shimla &amp; Rishikesh). All rights reserved.</p>
          <p>Sample travel website built with React &amp; Vite.</p>
        </div>
      </div>
    </footer>
  )
}
