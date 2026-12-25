import type { ReactNode } from 'react';
import type { SocialLink } from '../types';

export function TgLogo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="64"
      height="44"
      viewBox="0 0 74 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Geometric angled NV monogram matching the original template weight */}
      <path d="M4 44L10 4H18.5L29 29L32.8 4H41L35 44H26.8L16.2 19.2L12.4 44H4Z" fill="currentColor" />
      <path d="M43 4H51.6L55.2 31.2L65.4 4H73.5L56.8 44H49.2L43 4Z" fill="currentColor" />
    </svg>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={`section-divider ${className ?? ''}`} aria-hidden="true">
      <svg viewBox="0 0 170 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="7" x2="62" y2="7" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M68 2L75 12L82 2L85 7L88 2L95 12L102 2"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="108" y1="7" x2="170" y2="7" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

export function ItWatermark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M126 32C126 20 136 10 148 10H172C184 10 194 20 194 32V42H238C268 42 292 66 292 96V248C292 278 268 302 238 302H82C52 302 28 278 28 248V96C28 66 52 42 82 42H126V32Z"
        stroke="#000000"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <text
        x="160"
        y="220"
        textAnchor="middle"
        fill="#000000"
        fontFamily="Montserrat, sans-serif"
        fontWeight="800"
        fontSize="140"
        letterSpacing="6"
      >
        IT
      </text>
    </svg>
  );
}

export function ServiceIcon({ type }: { type: 'design' | 'development' | 'maintenance' }) {
  if (type === 'design') {
    return (
      <svg className="service-card__icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.6">
        <path d="M14 58L58 14L66 22L22 66L10 70L14 58Z" strokeLinejoin="round" />
        <line x1="48" y1="24" x2="56" y2="32" />
        <path d="M18 14L66 62L56 72L8 24L18 14Z" strokeLinejoin="round" />
        <line x1="25" y1="21" x2="29" y2="17" />
        <line x1="34" y1="30" x2="38" y2="26" />
        <line x1="43" y1="39" x2="47" y2="35" />
        <line x1="52" y1="48" x2="56" y2="44" />
      </svg>
    );
  }
  if (type === 'development') {
    return (
      <svg className="service-card__icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.6">
        <path
          d="M54 14C48 14 43 18 42 24L16 50C12 54 12 60 16 64C20 68 26 68 30 64L56 38C62 37 66 32 66 26C66 23 65 21 64 19L56 27L53 24L61 16C59 15 57 14 54 14Z"
          strokeLinejoin="round"
        />
        <line x1="16" y1="16" x2="64" y2="64" strokeLinecap="round" />
        <path d="M10 10L22 14L14 22L10 10Z" fill="currentColor" stroke="none" />
        <path d="M52 58L60 50L70 60C72 62 72 66 70 68C68 70 64 70 62 68L52 58Z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="service-card__icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2.4">
      <circle cx="30" cy="30" r="10" />
      <path d="M30 12V16M30 44V48M12 30H16M44 30H48M17 17L20 20M40 40L43 43M43 17L40 20M20 40L17 43" strokeWidth="4" strokeLinecap="round" />
      <circle cx="56" cy="54" r="7" />
      <path d="M56 41V44M56 64V67M43 54H46M66 54H69M47 45L49 47M63 61L65 63M65 45L63 47M49 61L47 63" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="6" y="6" width="68" height="68" rx="4" strokeDasharray="6 6" opacity="0.55" />
    </svg>
  );
}

export function SkillIcon({ iconKey }: { iconKey: string }) {
  const icons: Record<string, ReactNode> = {
    html5: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 6L14 52L32 58L50 52L54 6H10Z" fill="#E34F26" />
        <path d="M32 10V54L46.5 49L49.8 10H32Z" fill="#EF652A" />
        <path d="M18 16H46L45 22H24.5L25 28H44.5L43 45L32 48.5L21 45L20.3 36H26L26.4 40.5L32 42.3L37.6 40.5L38.3 33.5H19.6L18 16Z" fill="#FFF" />
      </svg>
    ),
    css3: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 6L14 52L32 58L50 52L54 6H10Z" fill="#1572B6" />
        <path d="M32 10V54L46.5 49L49.8 10H32Z" fill="#33A9DC" />
        <path d="M18 16H46L45.2 22H32L32 22H18.8L19.4 28H39L38 40L32 42L26 40L25.6 35H20L20.8 44.5L32 48.2L43.2 44.5L44.8 28L46 16H18Z" fill="#FFF" />
      </svg>
    ),
    sass: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <text x="32" y="42" textAnchor="middle" fill="#CD6799" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="26">
          Sass
        </text>
      </svg>
    ),
    javascript: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="52" height="52" fill="#F7DF1E" />
        <text x="38" y="49" textAnchor="middle" fill="#000" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="28">
          JS
        </text>
      </svg>
    ),
    react: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="5" fill="#61DAFB" />
        <ellipse cx="32" cy="32" rx="26" ry="10" stroke="#61DAFB" strokeWidth="2.8" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" stroke="#61DAFB" strokeWidth="2.8" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" stroke="#61DAFB" strokeWidth="2.8" />
      </svg>
    ),
    bootstrap: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="52" height="52" rx="10" fill="#563D7C" />
        <text x="32" y="45" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="34">
          B
        </text>
      </svg>
    ),
    git: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M58 29L35 6C33.3 4.3 30.7 4.3 29 6L24.5 10.5L30.2 16.2C31.6 15.7 33.2 16 34.3 17.1C35.4 18.2 35.7 19.8 35.2 21.2L40.7 26.7C42.1 26.2 43.7 26.5 44.8 27.6C46.3 29.1 46.3 31.6 44.8 33.1C43.3 34.6 40.8 34.6 39.3 33.1C38.1 31.9 37.9 30.1 38.5 28.7L33.4 23.6V37C33.8 37.2 34.1 37.4 34.4 37.7C35.9 39.2 35.9 41.7 34.4 43.2C32.9 44.7 30.4 44.7 28.9 43.2C27.4 41.7 27.4 39.2 28.9 37.7C29.3 37.3 29.8 37 30.3 36.8V23.3C29.8 23.1 29.3 22.8 28.9 22.4C27.7 21.2 27.5 19.4 28.1 18L22.5 12.4L6 28.9C4.3 30.6 4.3 33.2 6 34.9L29 57.9C30.7 59.6 33.3 59.6 35 57.9L58 34.9C59.7 33.2 59.7 30.6 58 29Z" fill="#F05032" />
      </svg>
    ),
    figma: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 6H32V24H22C17 24 13 20 13 15C13 10 17 6 22 6Z" fill="#F24E1E" />
        <path d="M32 6H42C47 6 51 10 51 15C51 20 47 24 42 24H32V6Z" fill="#FF7262" />
        <path d="M22 24H32V42H22C17 42 13 38 13 33C13 28 17 24 22 24Z" fill="#A259FF" />
        <circle cx="41.5" cy="33" r="9" fill="#1ABCFE" />
        <path d="M22 42H32V50C32 55 28 59 23 59C17.5 59 13 55 13 50.5C13 45.8 17 42 22 42Z" fill="#0ACF83" />
      </svg>
    ),
    nodejs: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#68A063" />
        <text x="32" y="39" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="20">
          JS
        </text>
      </svg>
    ),
    mysql: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 46C18 38 20 28 28 20C34 14 44 12 52 16C48 20 44 26 44 34C44 40 48 44 52 46C44 44 38 40 34 34C30 38 22 44 12 46Z" stroke="#00758F" strokeWidth="3.2" strokeLinejoin="round" />
        <circle cx="44" cy="21" r="2" fill="#F29111" />
        <path d="M24 28C28 24 34 22 38 22" stroke="#F29111" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
    mongodb: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 6C32 6 48 20 48 36C48 47 39 54 33.5 56V60H30.5V56C25 54 16 47 16 36C16 20 32 6 32 6Z" fill="#47A248" />
        <path d="M32 6V56C39 54 48 47 48 36C48 20 32 6 32 6Z" fill="#599636" />
        <rect x="31" y="24" width="2" height="32" fill="#B6E3A8" />
      </svg>
    ),
    typescript: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="52" height="52" rx="4" fill="#3178C6" />
        <text x="36" y="49" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="26">
          TS
        </text>
      </svg>
    ),
    flag_uk: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="uk-circle">
            <circle cx="32" cy="32" r="28" />
          </clipPath>
        </defs>
        <g clipPath="url(#uk-circle)">
          <rect width="64" height="64" fill="#012169" />
          <path d="M0 0L64 64M64 0L0 64" stroke="#FFF" strokeWidth="10" />
          <path d="M0 0L64 64M64 0L0 64" stroke="#C8102E" strokeWidth="5" />
          <path d="M32 0V64M0 32H64" stroke="#FFF" strokeWidth="16" />
          <path d="M32 0V64M0 32H64" stroke="#C8102E" strokeWidth="9" />
        </g>
        <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
      </svg>
    ),
    flag_es: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="es-circle">
            <circle cx="32" cy="32" r="28" />
          </clipPath>
        </defs>
        <g clipPath="url(#es-circle)">
          <rect width="64" height="64" fill="#AA151B" />
          <rect y="18" width="64" height="28" fill="#F1BF00" />
        </g>
        <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
      </svg>
    ),
    cpp: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#00599C" />
        <polygon points="32,60 56,46 56,32 32,32" fill="#004482" />
        <text x="31" y="39" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="18">
          C++
        </text>
      </svg>
    ),
    c: (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#659AD2" />
        <polygon points="32,60 56,46 56,32 32,32" fill="#283593" />
        <text x="32" y="42" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="28">
          C
        </text>
      </svg>
    ),
  };

  return (
    <span className="skill-item__icon" aria-hidden="true">
      {icons[iconKey] || (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" fill="#1D1D1D" />
          <text x="32" y="40" textAnchor="middle" fill="#FFF" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="22">
            {iconKey.slice(0, 2).toUpperCase()}
          </text>
        </svg>
      )}
    </span>
  );
}

export function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  switch (platform) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 17.5V10H5.87v7.5h2.47zM7.1 8.98a1.43 1.43 0 1 0 0-2.86 1.43 1.43 0 0 0 0 2.86zm11.03 8.52v-4.12c0-2.2-.47-3.89-3.04-3.89-1.23 0-2.06.68-2.4 1.32h-.03V10h-2.37v7.5h2.47v-3.71c0-.98.18-1.93 1.4-1.93 1.2 0 1.21 1.12 1.21 1.99v3.65h2.46z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M15 8h-2a2 2 0 0 0-2 2v11M8 13h6" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function FooterMailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function DoubleChevronUp() {
  return (
    <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9l6-5 6 5" />
      <path d="M4 15l6-5 6 5" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}
