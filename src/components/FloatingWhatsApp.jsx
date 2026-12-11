import { getWhatsAppUrl, personalInfo } from '../data/portfolioData'
import { WhatsAppIcon } from './SocialIcons'

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label={`Chat with ${personalInfo.fullName} on WhatsApp`}
      title="Chat with me on WhatsApp"
    >
      <WhatsAppIcon size={24} />
      <span className="floating-whatsapp-label">WhatsApp</span>
    </a>
  )
}
