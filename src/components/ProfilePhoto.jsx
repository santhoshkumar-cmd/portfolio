import portraitImg from '../assets/santhosh-portrait.jpg'
import { personalInfo } from '../data/portfolioData'

export default function ProfilePhoto({ variant = 'hero' }) {
  if (variant === 'about') {
    return (
      <figure className="about-photo-card" data-scroll-reveal>
        <div className="about-photo-frame">
          <img
            src={portraitImg}
            alt={`Portrait of ${personalInfo.fullName}`}
            className="about-photo-img"
            width="900"
            height="985"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="about-photo-caption">
          <span className="about-photo-name">{personalInfo.fullName}</span>
          <span className="about-photo-sub">{personalInfo.tagline}</span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="hero-photo-frame">
      <div className="hero-photo-inner">
        <img
          src={portraitImg}
          alt={`Portrait of ${personalInfo.fullName}`}
          className="hero-photo-img"
          width="900"
          height="985"
          decoding="async"
        />
      </div>
      <figcaption className="hero-photo-caption">
        <span>{personalInfo.department}</span>
        <span className="hero-photo-badge">● {personalInfo.academicYear}</span>
      </figcaption>
    </figure>
  )
}
