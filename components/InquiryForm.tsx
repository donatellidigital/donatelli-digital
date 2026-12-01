'use client';

import { useState, type FormEvent } from 'react';
import styles from '@/app/studio.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function InquiryForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending' || status === 'sent') return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const details = String(form.get('details') ?? '').trim();
    const website = String(form.get('website') ?? '').trim();

    if (name.length < 2 || details.length < 10) {
      setStatus('idle');
      const input = event.currentTarget.elements.namedItem(
        name.length < 2 ? 'name' : 'details'
      ) as HTMLInputElement | HTMLTextAreaElement;
      input.setCustomValidity(
        name.length < 2 ? 'Please enter your name.' : 'Please tell me a little about your project.'
      );
      input.reportValidity();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          services: [],
          budget: 'Not sure yet',
          details: website ? `${details}\n\nCurrent website: ${website}` : details
        })
      });
      if (!response.ok) throw new Error('Inquiry could not be sent.');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} aria-label="Project inquiry">
      <fieldset disabled={status === 'sending' || status === 'sent'}>
        <div className={styles.formRow}>
          <div>
            <label htmlFor="inquiry-name">Name</label>
            <input id="inquiry-name" name="name" autoComplete="name" required minLength={2} maxLength={120}
              onInput={(event) => event.currentTarget.setCustomValidity('')} />
          </div>
          <div>
            <label htmlFor="inquiry-email">Email</label>
            <input id="inquiry-email" name="email" type="email" autoComplete="email" required maxLength={254} />
          </div>
        </div>
        <div>
          <label htmlFor="inquiry-site">Current website <span>(optional)</span></label>
          <input id="inquiry-site" name="website" type="text" inputMode="url" autoComplete="url" spellCheck={false} maxLength={240} />
        </div>
        <div>
          <label htmlFor="inquiry-details">What do you need?</label>
          <textarea id="inquiry-details" name="details" rows={4} required minLength={10} maxLength={3000}
            onInput={(event) => event.currentTarget.setCustomValidity('')} />
        </div>
        <button type="submit" className={styles.primary}>
          {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Inquiry sent' : 'Send project inquiry'}
        </button>
      </fieldset>
      <div role="status" aria-live="polite">
        {status === 'sent' && <p className={styles.feedback}>Thanks. Your inquiry is in. I’ll reply by email.</p>}
      </div>
      {status === 'error' && (
        <p className={styles.feedback} role="alert">Your inquiry didn’t go through. Please try again or email <a href="mailto:mark@donatellidigital.com">mark@donatellidigital.com</a>.</p>
      )}
    </form>
  );
}
