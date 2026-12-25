import { useEffect } from 'react';
import { CloseIcon } from './Icons';

export interface ModalPayload {
  kicker: string;
  title: string;
  body: string;
  imageUrl?: string;
  techStack?: string[];
  demoUrl?: string;
  repoUrl?: string;
}

interface ProjectModalProps {
  data: ModalPayload | null;
  onClose: () => void;
}

export function ProjectModal({ data, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!data) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-card__close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        {data.imageUrl && (
          <img src={data.imageUrl} alt={data.title} className="modal-card__media" />
        )}

        <div className="modal-card__body">
          <p className="modal-card__kicker">{data.kicker}</p>
          <h3 id="modal-title" className="modal-card__title">
            {data.title}
          </h3>
          <p className="modal-card__text">{data.body}</p>

          {data.techStack && data.techStack.length > 0 && (
            <div className="modal-card__stack">
              {data.techStack.map((tech) => (
                <span key={tech} className="modal-card__chip">
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="modal-card__actions">
            {data.demoUrl && (
              <a
                href={data.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="bar-btn"
              >
                LIVE DEMO
              </a>
            )}
            {data.repoUrl && (
              <a
                href={data.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="bar-btn"
              >
                SOURCE CODE
              </a>
            )}
            <button type="button" className="bar-btn" onClick={onClose}>
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
