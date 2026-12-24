import FadeIn from '@/components/fade-in'
import ContactWidget from '@/components/widgets/contact-widget'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({ title: 'Contact', path: '/contact' })

export default function ContactPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <FadeIn className="w-full max-w-sm">
        <ContactWidget />
      </FadeIn>
    </div>
  )
}
