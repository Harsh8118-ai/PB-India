import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/site-data'

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-olive"
    >
      <MessageCircle className="size-5 text-olive-deep" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
      <span className="sr-only sm:hidden">Chat on WhatsApp</span>
    </a>
  )
}
