import type { Profile } from '../types';
import { ItWatermark } from './Icons';

interface ItBerriesProps {
  profile: Profile;
  onReadMore: () => void;
}

export function ItBerries({ profile, onReadMore }: ItBerriesProps) {
  return (
    <section className="berries" aria-labelledby="berries-heading">
      <ItWatermark className="berries__watermark" />
      <div className="berries__inner">
        <div className="berries__text-col">
          <h2 id="berries-heading" className="berries__title">
            {profile.itBerriesTitle}
          </h2>
          <p className="berries__desc">{profile.itBerriesSummary}</p>
          <button
            type="button"
            className="bar-btn bar-btn--light"
            onClick={onReadMore}
          >
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
}
