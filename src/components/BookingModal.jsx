import { useMemo, useState } from 'react'
import {
  X,
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  Printer,
  ShieldCheck,
  Minus,
  Plus,
  ArrowLeft,
  ArrowRight,
  Loader2,
} from 'lucide-react'
import { ROOM_TIERS, ADD_ONS, formatINR } from '../data/travelData'
import { saveTourBooking } from '../lib/supabase'

const getDefaultDate = () => {
  const d = new Date()
  d.setDate(d.getDate() + 14)
  return d.toISOString().split('T')[0]
}

export default function BookingModal({
  isOpen,
  packages,
  initialPackage,
  initialOptions,
  onClose,
  onConfirmBooking,
}) {
  const defaultPkgId = initialPackage?.id || packages[0]?.id
  const [step, setStep] = useState(1)
  const [pkgId, setPkgId] = useState(defaultPkgId)
  const [travelDate, setTravelDate] = useState(getDefaultDate())
  const [pickup, setPickup] = useState(
    initialOptions?.pickup || initialPackage?.pickup?.[0] || packages[0]?.pickup?.[0] || 'Delhi',
  )
  const [tierId, setTierId] = useState(initialOptions?.tierId || 'deluxe')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [paymentMode, setPaymentMode] = useState('token')

  const [guest, setGuest] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    notes: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState(null)

  const pkg = useMemo(
    () => packages.find((p) => p.id === pkgId) || packages[0],
    [packages, pkgId],
  )
  const tier = ROOM_TIERS.find((t) => t.id === tierId) || ROOM_TIERS[0]

  const pricing = useMemo(() => {
    const perAdult = pkg.price + tier.surcharge
    const perChild = Math.round(perAdult * 0.6)
    const baseTotal = adults * perAdult + children * perChild

    const addOnTotal = selectedAddOns.reduce((sum, id) => {
      const item = ADD_ONS.find((a) => a.id === id)
      if (!item) return sum
      return sum + (item.perBooking ? item.price : item.price * (adults + children))
    }, 0)

    const groupDiscount = adults + children >= 6 ? Math.round(baseTotal * 0.08) : 0
    const subtotal = baseTotal + addOnTotal - groupDiscount
    const gst = Math.round(subtotal * 0.05)
    const grandTotal = subtotal + gst
    const dueNow = paymentMode === 'token' ? Math.round(grandTotal * 0.25) : grandTotal

    return { perAdult, perChild, baseTotal, addOnTotal, groupDiscount, subtotal, gst, grandTotal, dueNow }
  }, [pkg, tier, adults, children, selectedAddOns, paymentMode])

  if (!isOpen) return null

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handlePkgChange = (newId) => {
    setPkgId(newId)
    const nextPkg = packages.find((p) => p.id === newId)
    if (nextPkg) setPickup(nextPkg.pickup[0])
  }

  const handleNextFromStep1 = () => {
    if (!travelDate) {
      setError('Please select a preferred travel date.')
      return
    }
    setError('')
    setStep(2)
  }

  const handleNextFromStep2 = () => {
    if (!guest.name.trim() || !guest.email.trim() || !guest.phone.trim()) {
      setError('Please complete your full name, email address, and mobile number.')
      return
    }
    if (guest.phone.trim().length < 6 || guest.phone.trim().length > 30) {
      setError('Please enter a valid mobile number (6–30 characters, e.g., +91 98765 43210).')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(guest.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setStep(3)
  }

  const handleConfirm = async () => {
    setError('')
    setSubmitting(true)
    const id = `HMR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    const record = {
      id,
      createdAt: new Date().toISOString(),
      packageId: pkg.id,
      packageTitle: pkg.title,
      packageImage: pkg.image,
      duration: pkg.duration,
      state: pkg.state,
      travelDate,
      pickup,
      tierLabel: tier.label,
      adults,
      children,
      addOns: selectedAddOns
        .map((aid) => ADD_ONS.find((a) => a.id === aid)?.label)
        .filter(Boolean),
      guest,
      paymentMode,
      pricing,
      amountPaid: pricing.dueNow,
      totalAmount: pricing.grandTotal,
      status: paymentMode === 'token' ? 'Reserved (25% Token)' : 'Confirmed (Paid)',
    }
    try {
      await saveTourBooking(record)
      setConfirmed(record)
      setStep(4)
      onConfirmBooking(record)
    } catch (err) {
      setError(err?.message || 'Could not save your reservation. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reserve tour package"
        className="relative z-10 w-full max-w-3xl max-h-[94vh] flex flex-col rounded-[26px] bg-white shadow-2xl overflow-hidden animate-fade-up"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#ECE9E4] bg-[#FAF9F7]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#E9641B]">
              {step === 4 ? 'Reservation Complete' : `Step ${step} of 3 · Instant Booking`}
            </p>
            <h3 className="text-[18px] sm:text-[20px] font-extrabold text-[#141414]">
              {step === 1 && 'Customize Your Trip'}
              {step === 2 && 'Lead Traveler Details'}
              {step === 3 && 'Review & Confirm Reservation'}
              {step === 4 && 'Your Himalayan Escape Is Reserved!'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 rounded-full bg-white border border-[#E5E1DB] flex items-center justify-center text-[#141414] hover:border-[#E9641B] hover:text-[#E9641B] transition cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Stepper bar */}
        {step < 4 && (
          <div className="h-1 bg-[#F0EDE8]">
            <div
              className="h-full bg-[#E9641B] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* Body */}
        <div className="overflow-y-auto thin-scroll flex-1 p-5 sm:p-7">
          {error && (
            <div className="mb-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-2.5 text-[13px] font-medium text-[#B91C1C]">
              {error}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-[12px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                  Select Tour Package
                </label>
                <select
                  value={pkgId}
                  onChange={(e) => handlePkgChange(e.target.value)}
                  className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-3 text-[14px] font-semibold text-[#141414] focus:outline-none focus:border-[#E9641B]"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.duration}) — {formatINR(p.price)}/person
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E9641B]" />
                    Departure Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] font-medium focus:outline-none focus:border-[#E9641B]"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E9641B]" />
                    Pickup Hub
                  </label>
                  <select
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full rounded-xl border border-[#DFDBD4] bg-white px-4 py-2.5 text-[14px] font-medium focus:outline-none focus:border-[#E9641B]"
                  >
                    {pkg.pickup.map((hub) => (
                      <option key={hub} value={hub}>
                        {hub}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Travelers steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E8E5E0] p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-bold text-[#141414] flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#E9641B]" />
                      Adults (12+ yrs)
                    </p>
                    <p className="text-[12px] text-[#777777]">
                      {formatINR(pricing.perAdult)} / adult
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      aria-label="Decrease adults"
                      className="w-8 h-8 rounded-full border border-[#DDD8D0] flex items-center justify-center hover:border-[#E9641B] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-[15px] font-bold">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.min(20, a + 1))}
                      aria-label="Increase adults"
                      className="w-8 h-8 rounded-full border border-[#DDD8D0] flex items-center justify-center hover:border-[#E9641B] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E8E5E0] p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-bold text-[#141414]">Children (5–11 yrs)</p>
                    <p className="text-[12px] text-[#777777]">
                      {formatINR(pricing.perChild)} (40% off)
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      aria-label="Decrease children"
                      className="w-8 h-8 rounded-full border border-[#DDD8D0] flex items-center justify-center hover:border-[#E9641B] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-[15px] font-bold">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.min(12, c + 1))}
                      aria-label="Increase children"
                      className="w-8 h-8 rounded-full border border-[#DDD8D0] flex items-center justify-center hover:border-[#E9641B] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Stay tier */}
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                  Stay Category
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {ROOM_TIERS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      className={`rounded-2xl p-3 text-left border transition cursor-pointer ${
                        tierId === t.id
                          ? 'border-[#E9641B] bg-[#FFF5EE]'
                          : 'border-[#E8E5E0] bg-white hover:border-[#CFCAC2]'
                      }`}
                    >
                      <p className="text-[13.5px] font-bold text-[#141414]">{t.label}</p>
                      <p className="text-[11.5px] text-[#E9641B] font-semibold">
                        {t.surcharge === 0 ? 'Included' : `+${formatINR(t.surcharge)} / person`}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional add-ons */}
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#666666] mb-2">
                  Optional Experience Add-Ons
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADD_ONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id)
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start gap-3 rounded-2xl border p-3.5 cursor-pointer transition ${
                          checked ? 'border-[#E9641B] bg-[#FFF5EE]' : 'border-[#E8E5E0] hover:border-[#CFCAC2]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddOn(addon.id)}
                          className="mt-1 accent-[#E9641B]"
                        />
                        <div>
                          <p className="text-[13px] font-bold text-[#141414]">{addon.label}</p>
                          <p className="text-[11.5px] text-[#666666]">
                            {formatINR(addon.price)} {addon.perBooking ? 'per group' : 'per person'}
                          </p>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                    Lead Traveler Full Name *
                  </label>
                  <input
                    type="text"
                    value={guest.name}
                    onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                    placeholder="e.g., Priya Verma"
                    className="w-full rounded-xl border border-[#DFDBD4] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                    Mobile / WhatsApp (+91) *
                  </label>
                  <input
                    type="tel"
                    value={guest.phone}
                    onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#DFDBD4] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={guest.email}
                    onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                    placeholder="priya@example.com"
                    className="w-full rounded-xl border border-[#DFDBD4] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                  />
                </div>
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                    Home City
                  </label>
                  <input
                    type="text"
                    value={guest.city}
                    onChange={(e) => setGuest({ ...guest, city: e.target.value })}
                    placeholder="e.g., Mumbai, Delhi, Bengaluru"
                    className="w-full rounded-xl border border-[#DFDBD4] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold text-[#333333] mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows="3"
                  value={guest.notes}
                  onChange={(e) => setGuest({ ...guest, notes: e.target.value })}
                  placeholder="Jain / Satvik meals, honeymoon cake, senior-friendly ground floor rooms, flight arrival time..."
                  className="w-full rounded-xl border border-[#DFDBD4] px-4 py-2.5 text-[14px] focus:outline-none focus:border-[#E9641B] resize-none"
                />
              </div>

              <div className="rounded-2xl bg-[#F7F6F4] p-4 flex items-start gap-3 text-[12.5px] text-[#555555]">
                <ShieldCheck className="w-5 h-5 text-[#1F8A5B] shrink-0 mt-0.5" />
                <p>
                  No online payment is charged in this step. Submitting saves your reservation
                  request directly to our Himora backend so our team can confirm availability and
                  send payment instructions.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#E8E5E0] p-4 flex gap-4 items-center">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-24 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#E9641B]">
                    {pkg.state} · {pkg.duration}
                  </p>
                  <h4 className="text-[16px] font-extrabold text-[#141414] truncate">{pkg.title}</h4>
                  <p className="text-[12.5px] text-[#666666]">
                    {travelDate} · Ex-{pickup} · {tier.label} Stay · {adults} Adult
                    {adults > 1 ? 's' : ''}
                    {children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''}
                  </p>
                </div>
              </div>

              {/* Payment option */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMode('token')}
                  className={`rounded-2xl p-4 text-left border transition cursor-pointer ${
                    paymentMode === 'token'
                      ? 'border-[#E9641B] bg-[#FFF5EE]'
                      : 'border-[#E8E5E0] bg-white'
                  }`}
                >
                  <p className="text-[13.5px] font-extrabold text-[#141414]">
                    Reserve With 25% Token
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    Pay {formatINR(Math.round(pricing.grandTotal * 0.25))} now, rest 7 days before
                    trip.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMode('full')}
                  className={`rounded-2xl p-4 text-left border transition cursor-pointer ${
                    paymentMode === 'full'
                      ? 'border-[#E9641B] bg-[#FFF5EE]'
                      : 'border-[#E8E5E0] bg-white'
                  }`}
                >
                  <p className="text-[13.5px] font-extrabold text-[#141414]">Pay Full Amount</p>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    Lock {formatINR(pricing.grandTotal)} with instant e-voucher.
                  </p>
                </button>
              </div>

              {/* Fare breakdown */}
              <div className="rounded-2xl bg-[#F7F6F4] p-5 space-y-2.5 text-[13.5px]">
                <div className="flex justify-between text-[#444444]">
                  <span>
                    Base Fare ({adults} Adult{adults > 1 ? 's' : ''}
                    {children > 0 ? ` + ${children} Child` : ''}, {tier.label})
                  </span>
                  <span className="font-semibold">{formatINR(pricing.baseTotal)}</span>
                </div>
                {pricing.addOnTotal > 0 && (
                  <div className="flex justify-between text-[#444444]">
                    <span>Selected Add-Ons</span>
                    <span className="font-semibold">{formatINR(pricing.addOnTotal)}</span>
                  </div>
                )}
                {pricing.groupDiscount > 0 && (
                  <div className="flex justify-between text-[#147A4E]">
                    <span>Group Discount (6+ travelers · 8%)</span>
                    <span className="font-semibold">−{formatINR(pricing.groupDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#444444]">
                  <span>GST (5%)</span>
                  <span className="font-semibold">{formatINR(pricing.gst)}</span>
                </div>
                <div className="border-t border-[#DFDBD4] pt-3 flex justify-between text-[16px] font-extrabold text-[#141414]">
                  <span>Grand Total</span>
                  <span>{formatINR(pricing.grandTotal)}</span>
                </div>
                <div className="flex justify-between text-[14px] font-bold text-[#E9641B]">
                  <span>Due Now (Simulated Checkout)</span>
                  <span>{formatINR(pricing.dueNow)}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Confirmation */}
          {step === 4 && confirmed && (
            <div id="booking-receipt" className="text-center py-4 space-y-5 animate-fade-up">
              <div className="mx-auto w-16 h-16 rounded-full bg-[#E8F7EE] flex items-center justify-center text-[#147A4E]">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <p className="text-[12px] font-bold uppercase tracking-widest text-[#E9641B]">
                  Booking ID: {confirmed.id}
                </p>
                <h4 className="mt-1 text-[24px] sm:text-[28px] font-extrabold text-[#141414]">
                  Thank you, {confirmed.guest.name}!
                </h4>
                <p className="mt-1.5 text-[14px] text-[#666666]">
                  Reservation saved to our backend. Your voucher summary is below.
                </p>
              </div>

              <div className="mx-auto max-w-md rounded-2xl bg-[#F7F6F4] border border-[#E8E5E0] p-5 text-left text-[13.5px] space-y-2.5">
                <div className="flex justify-between gap-2">
                  <span className="text-[#666666]">Package</span>
                  <span className="font-bold text-[#141414] text-right">{confirmed.packageTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Departure</span>
                  <span className="font-semibold text-[#141414]">
                    {confirmed.travelDate} · Ex-{confirmed.pickup}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Travelers</span>
                  <span className="font-semibold text-[#141414]">
                    {confirmed.adults} Adult{confirmed.adults > 1 ? 's' : ''}
                    {confirmed.children > 0 ? `, ${confirmed.children} Child` : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Stay Tier</span>
                  <span className="font-semibold text-[#141414]">{confirmed.tierLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Status</span>
                  <span className="font-bold text-[#147A4E]">{confirmed.status}</span>
                </div>
                <div className="border-t border-[#DFDBD4] pt-2.5 flex justify-between font-extrabold text-[#141414]">
                  <span>Total Trip Cost</span>
                  <span>{formatINR(confirmed.totalAmount)}</span>
                </div>
                <div className="flex justify-between font-bold text-[#E9641B]">
                  <span>Demo Token / Paid</span>
                  <span>{formatINR(confirmed.amountPaid)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD8D0] px-5 py-2.5 text-[13.5px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Summary
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-[#E9641B] px-7 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#D35512] transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal footer for steps 1-3 */}
        {step < 4 && (
          <div className="border-t border-[#ECE9E4] bg-white px-5 sm:px-7 py-4 flex items-center justify-between gap-3">
            <div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError('')
                    setStep((s) => s - 1)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD8D0] px-4 py-2.5 text-[13.5px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                    Est. Total (incl. GST)
                  </p>
                  <p className="text-[19px] font-extrabold text-[#141414]">
                    {formatINR(pricing.grandTotal)}
                  </p>
                </div>
              )}
            </div>

            {step === 1 && (
              <button
                type="button"
                onClick={handleNextFromStep1}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E9641B] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#D35512] transition cursor-pointer"
              >
                Traveler Details
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {step === 2 && (
              <button
                type="button"
                onClick={handleNextFromStep2}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E9641B] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#D35512] transition cursor-pointer"
              >
                Review Fare
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {step === 3 && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirm}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9641B] px-7 py-3 text-[14px] font-bold text-white hover:bg-[#D35512] disabled:opacity-65 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>Confirm Reservation ({formatINR(pricing.dueNow)})</>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
