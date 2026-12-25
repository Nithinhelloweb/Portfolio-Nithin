import type { Profile } from '../types';
import { DoubleChevronUp, FooterMailIcon, SocialIcon } from './Icons';

interface FooterProps {
  profile: Profile;
  onOpenAdmin: () => void;
}

export function Footer({ profile, onOpenAdmin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const facebook = profile.socialLinks.find((s) => s.platform === 'facebook');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');
  const instagram = profile.socialLinks.find((s) => s.platform === 'instagram');
  const email = profile.socialLinks.find((s) => s.platform === 'email');

  // Split copyright so the author name renders bold matching Figma
  const renderCopyright = (text: string) => {
    const marker = 'All Rights Reserved.';
    const idx = text.indexOf(marker);
    if (idx > 0) {
      return (
        <>
          <strong>{text.slice(0, idx).trim()}</strong> {marker}
        </>
      );
    }
    return text;
  };

  return (
    <footer className="footer">
      <button type="button" className="footer__top-btn" onClick={scrollToTop}>
        <DoubleChevronUp />
        <span>BACK TO TOP</span>
      </button>

      <div className="footer__socials" aria-label="Footer social links">
        <a
          href={facebook?.url || 'https://www.facebook.com/'}
          target="_blank"
          rel="noreferrer"
          className="footer__social-link"
          aria-label="Facebook"
        >
          <SocialIcon platform="facebook" />
        </a>
        <a
          href={linkedin?.url || 'https://www.linkedin.com/'}
          target="_blank"
          rel="noreferrer"
          className="footer__social-link"
          aria-label="LinkedIn"
        >
          <SocialIcon platform="linkedin" />
        </a>
        <a
          href={instagram?.url || 'https://www.instagram.com/'}
          target="_blank"
          rel="noreferrer"
          className="footer__social-link"
          aria-label="Instagram"
        >
          <SocialIcon platform="instagram" />
        </a>
        <a
          href={email?.url || 'mailto:contact@example.com'}
          className="footer__social-link"
          aria-label="Email"
        >
          <FooterMailIcon />
        </a>
      </div>

      <div className="footer__meta">
        <p className="footer__copyright">{renderCopyright(profile.footerCopyright)}</p>
        <div className="footer__sub-row">
          <span>Design adapted from Figma Community (CC BY 4.0)</span>
          <span className="footer__sub-dot" aria-hidden="true">·</span>
          <button type="button" className="footer__admin-btn" onClick={onOpenAdmin}>
            Admin CMS
          </button>
        </div>
      </div>
    </footer>
  );
}
