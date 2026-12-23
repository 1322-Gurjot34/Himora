import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ message, onDismiss }) {
  if (!message) return null
  return (
    <div className="fixed bottom-5 right-5 z-[60] max-w-sm animate-fade-up">
      <div className="flex items-center gap-3 rounded-2xl bg-[#141414] text-white px-4 py-3.5 shadow-2xl border border-white/10">
        <CheckCircle2 className="w-5 h-5 text-[#4ADE80] shrink-0" />
        <p className="text-[13.5px] font-medium leading-snug">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-white/60 hover:text-white cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
