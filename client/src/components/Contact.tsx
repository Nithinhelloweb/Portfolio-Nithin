import { useState, type FormEvent } from 'react';
import { submitContact } from '../api';
import type { Profile } from '../types';
import { SectionDivider } from './Icons';

interface ContactProps {
  profile: Profile;
}

const MAX_MESSAGE = 3000;

export function Contact({ profile }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setFeedback({ type: 'error', text: 'Please enter a message (at least 10 characters).' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContact({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });
      setFeedback({ type: 'success', text: res.message });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to send message right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__header">
          <h2 id="contact-heading" className="boxed-title">
            CONTACT
          </h2>
          <p className="contact__intro">{profile.contactIntro}</p>
        </div>

        <SectionDivider className="contact__divider" />

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__field">
            <label htmlFor="contact-name" className="sr-only">
              Enter your name
            </label>
            <input
              id="contact-name"
              type="text"
              className="contact__input"
              placeholder="ENTER YOUR NAME*"
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-email" className="sr-only">
              Enter your email
            </label>
            <input
              id="contact-email"
              type="email"
              className="contact__input"
              placeholder="ENTER YOUR EMAIL*"
              maxLength={180}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-phone" className="sr-only">
              Phone number
            </label>
            <input
              id="contact-phone"
              type="tel"
              className="contact__input"
              placeholder="PHONE NUMBER"
              maxLength={40}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
          </div>

          <div className="contact__field">
            <label htmlFor="contact-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="contact-message"
              className="contact__textarea"
              placeholder="YOUR MESSAGE*"
              maxLength={MAX_MESSAGE}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            {message.length > 0 && (
              <div className="contact__counter">
                {message.length} / {MAX_MESSAGE}
              </div>
            )}
          </div>

          {feedback && (
            <div
              role="status"
              className={`contact__feedback ${
                feedback.type === 'success' ? 'contact__feedback--success' : 'contact__feedback--error'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div className="contact__submit-wrap">
            <button type="submit" className="bar-btn" disabled={submitting}>
              {submitting ? 'SENDING...' : 'SUBMIT'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
