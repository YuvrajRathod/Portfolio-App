import React, { useState } from 'react';
import Title from '../layouts/Title';
import ContactLeft, { email } from './ContactLeft';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (fields._honey) return;
    for (const key of ['name', 'email', 'subject', 'message']) {
      fields[key] = fields[key].trim();
      if (!fields[key]) {
        form.elements.namedItem(key).focus();
        setStatus('invalid');
        return;
      }
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    setStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/' + email, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...fields,
          _subject: 'Portfolio enquiry: ' + fields.subject,
          _template: 'table',
        }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || String(data.success) !== 'true' || /activat|confirm your email/i.test(data.message || '')) {
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('accepted');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <section id="contact" className="w-full py-20 border-b border-black">
      <div className="text-center"><Title title="Contact" des="Get in Touch" /></div>
      <div className="grid gap-8 lgl:grid-cols-[2fr_3fr]">
        <ContactLeft />
        <form onSubmit={submit} aria-busy={sending} onChange={() => { if (!sending) setStatus('idle'); }} className="min-w-0 flex flex-col gap-5 bg-gradient-to-r from-[#1e2024] to-[#23272b] p-5 lgl:p-8 rounded-lg shadow-shadowOne">
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <div className="grid md:grid-cols-2 gap-5">
            <label>Your name<input readOnly={sending} className="contactInput mt-2" name="name" autoComplete="name" required maxLength={80} /></label>
            <label>Phone (optional)<input readOnly={sending} className="contactInput mt-2" name="phone" autoComplete="tel" type="tel" maxLength={24} /></label>
          </div>
          <label>Email address<input readOnly={sending} className="contactInput mt-2" type="email" name="email" autoComplete="email" required maxLength={180} /></label>
          <label>Subject<input readOnly={sending} className="contactInput mt-2" name="subject" required maxLength={120} /></label>
          <label>Message<textarea readOnly={sending} className="contactTextArea mt-2" name="message" rows={5} required maxLength={1200} /></label>
          <p className="text-sm">FormSubmit forwards these details to my inbox. Please avoid sensitive information.</p>
          <button disabled={sending} type="submit" className="rounded-lg border border-current py-3 font-semibold text-designColor">{sending ? 'Sending…' : 'Send Message'}</button>
          <div aria-live="polite">
            {status === 'accepted' && <p>Thanks! Your message has been submitted.</p>}
            {status === 'invalid' && <p>Please complete all required fields.</p>}
            {status === 'error' && <p>Submission could not be confirmed. Your message is still here. You can also email me at <a className="underline" href={'mailto:' + email}>{email}</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
