import { contact } from '../data/contact'
import { BubbleIcon, MailIcon } from './icons'
import SectionTitle from './SectionTitle'

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="rounded-[28px] bg-wine px-[22px] py-8 text-white md:p-14"
    >
      <SectionTitle id="contact-title" icon={<BubbleIcon />} light>
        On en parle ?
      </SectionTitle>
      <p className="max-w-[560px] text-base leading-relaxed text-white/90 md:text-lg">
        Je réponds avec plaisir à toute proposition ou question sur mon parcours.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${contact.email}`} className="btn btn-white max-w-full">
          <MailIcon size={18} />
          <span className="truncate">{contact.email}</span>
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-white"
        >
          LinkedIn<span className="sr-only"> (nouvel onglet)</span>
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-white"
        >
          GitHub<span className="sr-only"> (nouvel onglet)</span>
        </a>
      </div>
    </section>
  )
}
