import { useState } from 'react';
import type { Profile } from '../types';
import { SectionDivider, ServiceIcon } from './Icons';

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__header">
          <h2 id="about-heading" className="boxed-title">
            {profile.aboutHeading}
          </h2>
          <p className="about__intro">{profile.aboutIntro}</p>
          {expanded && <p className="about__expanded">{profile.aboutExpanded}</p>}
          <button
            type="button"
            className="bar-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'SHOW LESS' : 'EXPLORE'}
          </button>
        </div>

        <SectionDivider className="about__divider" />

        <div className="services-grid">
          {profile.services.map((service, idx) => (
            <article
              key={service.id}
              className={`service-card ${
                idx === 2 && profile.services.length === 3 ? 'service-card--centered' : ''
              }`}
            >
              <ServiceIcon type={service.iconKey} />
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
            </article>
          ))}
        </div>

        <SectionDivider className="about__bottom-divider" />
      </div>
    </section>
  );
}
