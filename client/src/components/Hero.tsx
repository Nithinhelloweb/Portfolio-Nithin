import type { Profile } from '../types';
import { SectionDivider, SocialIcon } from './Icons';

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const heroSocials = profile.socialLinks.filter((s) =>
    ['email', 'github', 'linkedin'].includes(s.platform)
  );

  return (
    <section className="hero" id="top" aria-label="Introduction">
      {/* Desktop Diagonal Split */}
      <div className="hero__black-wedge" aria-hidden="true" />
      <div className="hero__portrait-wrap" aria-hidden="true">
        <img
          src={profile.heroImageUrl}
          alt=""
          className="hero__portrait"
          loading="eager"
        />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__greeting">{profile.greeting}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>

          <div className="hero__socials" aria-label="Social profiles">
            {heroSocials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                className="hero__social-tile"
                aria-label={social.label}
                target={social.platform === 'email' ? undefined : '_blank'}
                rel={social.platform === 'email' ? undefined : 'noreferrer'}
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Misty Mountain Variant matching Figma MOBILE frame */}
      <img
        src={profile.mobileHeroImageUrl}
        alt=""
        className="hero__mobile-bg"
        aria-hidden="true"
      />
      <div className="hero__mobile-content">
        <p className="hero__mobile-greeting">{profile.mobileGreeting}</p>
        <p className="hero__mobile-role">{profile.mobileRole}</p>
        <SectionDivider className="hero__mobile-divider" />
        <div className="hero__mobile-socials">
          {heroSocials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              className="hero__mobile-social"
              aria-label={social.label}
              target={social.platform === 'email' ? undefined : '_blank'}
              rel={social.platform === 'email' ? undefined : 'noreferrer'}
            >
              <SocialIcon platform={social.platform} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
