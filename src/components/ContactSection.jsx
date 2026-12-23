import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react'
import { saveTripInquiry } from '../lib/supabase'

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    region: 'Both Himachal & Uttarakhand',
    travelers: '2',
    month: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    if (form.phone.trim().length < 6 || form.phone.trim().length > 30) {
      setError('Please enter a valid mobile number (6–30 characters, e.g., +91 98765 43210).')
      return
    }
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await saveTripInquiry(form)
      setSubmitted(true)
      onNotify('Inquiry saved! Our Shimla desk will reach out shortly.')
    } catch (err) {
      setError(err?.message || 'Could not submit your inquiry right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact info */}
          <div className="lg:col-span-5">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E9641B]">
              Talk To Our Local Experts
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#141414] leading-[1.12]">
              Plan Your Mountain Journey
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#666666]">
              Whether you are booking a weekend escape to Rishikesh or a week-long Spiti circuit,
              our Himachal-based trip planners are happy to help customize stays, routes, and
              private cabs.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl bg-[#F7F6F4] p-5 border border-[#ECE9E4]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E9641B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[14px] font-bold text-[#141414]">Shimla Head Office</p>
                    <p className="mt-0.5 text-[13px] text-[#5C5C5C]">
                      Mall Road Extension, Near Scandal Point, Shimla, Himachal Pradesh 171001
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F6F4] p-5 border border-[#ECE9E4]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E9641B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[14px] font-bold text-[#141414]">Rishikesh Operations Desk</p>
                    <p className="mt-0.5 text-[13px] text-[#5C5C5C]">
                      Badrinath Road, Tapovan, Rishikesh, Uttarakhand 249192
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href="tel:+919816000123"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#ECE9E4] px-4 py-3.5 text-[13.5px] font-semibold text-[#141414] hover:border-[#E9641B] hover:text-[#E9641B] transition"
                >
                  <Phone className="w-4 h-4 text-[#E9641B]" />
                  +91 98160 00123
                </a>
                <a
                  href="mailto:hello@himoratravels.in"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#ECE9E4] px-4 py-3.5 text-[13.5px] font-semibold text-[#141414] hover:border-[#E9641B] hover:text-[#E9641B] transition truncate"
                >
                  <Mail className="w-4 h-4 text-[#E9641B] shrink-0" />
                  <span className="truncate">hello@himoratravels.in</span>
                </a>
              </div>

              <p className="flex items-center gap-2 text-[12.5px] text-[#666666] pl-1">
                <Clock className="w-4 h-4 text-[#E9641B]" />
                Mon – Sun, 9:00 AM to 9:00 PM IST (24/7 emergency line for active trips)
              </p>
            </div>
          </div>

          {/* Custom inquiry form */}
          <div className="lg:col-span-7 rounded-[26px] bg-[#F7F6F4] p-6 sm:p-8 lg:p-9 border border-[#ECE9E4]">
            {submitted ? (
              <div className="py-12 text-center animate-fade-up">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#E8F7EE] flex items-center justify-center text-[#147A4E]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="mt-4 text-[24px] font-extrabold text-[#141414]">
                  Inquiry Received, {form.name}!
                </h3>
                <p className="mt-2 max-w-md mx-auto text-[14.5px] text-[#5D5D5D]">
                  Your inquiry has been saved securely in our system. A Shimla trip expert will
                  reach out to <strong>{form.phone}</strong> with your custom {form.region}{' '}
                  itinerary shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      region: 'Both Himachal & Uttarakhand',
                      travelers: '2',
                      month: '',
                      notes: '',
                    })
                  }}
                  className="mt-6 rounded-xl bg-[#141414] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E9641B] transition cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-[21px] font-extrabold text-[#141414]">
                    Request a Free Custom Quote
                  </h3>
                  <p className="mt-1 text-[13px] text-[#666666]">
                    Share a few details and we’ll tailor stays, transport &amp; activities for you.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Aarav Sharma"
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      Preferred Region
                    </label>
                    <select
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    >
                      <option>Himachal Pradesh</option>
                      <option>Uttarakhand</option>
                      <option>Both Himachal &amp; Uttarakhand</option>
                      <option>Spiti / Offbeat Expedition</option>
                      <option>Kedarnath / Spiritual Yatra</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      No. of Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                      Tentative Travel Month
                    </label>
                    <input
                      type="text"
                      value={form.month}
                      onChange={(e) => setForm({ ...form, month: e.target.value })}
                      placeholder="e.g., May 2027"
                      className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                    Destinations or Special Requests
                  </label>
                  <textarea
                    rows="3"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Mention preferred pickup city (Delhi, Chandigarh, Dehradun), hotel style, or senior/kid needs..."
                    className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B] resize-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-[13px] font-medium text-[#B91C1C]">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9641B] px-7 py-3.5 text-[14px] font-bold text-white hover:bg-[#D35512] disabled:opacity-65 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Get Custom Itinerary
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
