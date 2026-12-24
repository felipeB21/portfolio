import FadeIn from '@/components/fade-in'
import ContactWidget from '@/components/widgets/contact-widget'

export default function ContactPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <FadeIn className="w-full max-w-sm">
        <ContactWidget />
      </FadeIn>
    </div>
  )
}
