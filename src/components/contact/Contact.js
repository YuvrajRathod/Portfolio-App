import React, { useState } from 'react';
import Title from '../layouts/Title';
import ContactLeft, { email } from './ContactLeft';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [draft, setDraft] = useState('');
  // Public Web3Forms form ID, optionally overridden at build time.
  const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY?.trim() ?? '042d43cd-34ab-4ccd-a194-3bd42690820a';
  const sending = status === 'sending';

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    if (fields.botcheck) return;
    for (const key of ['name', 'email', 'subject', 'message']) {
      fields[key] = fields[key].trim();
      if (!fields[key]) {
        form.elements.namedItem(key).focus();
        setStatus('invalid');
        return;
      }
    }
    const body = [
      'Name: ' + fields.name,
      'Email: ' + fields.email,
      ...(fields.phone.trim() ? ['Phone: ' + fields.phone.trim()] : []),
      '',
      fields.message,
    ].join('\n');
    setDraft('mailto:' + email + '?subject=' + encodeURIComponent(fields.subject) + '&body=' + encodeURIComponent(body));
    if (!accessKey) {
      setStatus('draft');
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          access_key: accessKey,
          subject: 'Portfolio enquiry: ' + fields.subject,
          from_name: 'Yuvraj Rathod Portfolio',
        }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || data.success !== true) {
        setStatus('error');
        return;
      }
      setDraft('');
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
        <form aria-label="Contact" onSubmit={submit} aria-busy={sending} onChange={() => { if (!sending) setStatus('idle'); }} className="min-w-0 flex flex-col gap-5 bg-gradient-to-r from-[#1e2024] to-[#23272b] p-5 lgl:p-8 rounded-lg shadow-shadowOne">
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
          <div className="grid md:grid-cols-2 gap-5">
            <label>Your name<input readOnly={sending} className="contactInput mt-2" name="name" autoComplete="name" required maxLength={80} /></label>
            <label>Phone (optional)<input readOnly={sending} className="contactInput mt-2" name="phone" autoComplete="tel" type="tel" maxLength={24} /></label>
          </div>
          <label>Email address<input readOnly={sending} className="contactInput mt-2" type="email" name="email" autoComplete="email" required maxLength={180} /></label>
          <label>Subject<input readOnly={sending} className="contactInput mt-2" name="subject" required maxLength={120} /></label>
          <label>Message<textarea readOnly={sending} className="contactTextArea mt-2" name="message" rows={5} required maxLength={1200} /></label>
          <button disabled={sending} type="submit" className="rounded-lg border border-current py-3 font-semibold text-designColor">{sending ? 'Sending…' : accessKey ? 'Send Message' : 'Prepare Email'}</button>
          <div aria-live="polite">
            {status === 'accepted' && <p>Thanks! Your message has been submitted.</p>}
            {status === 'invalid' && <p>Please complete all required fields.</p>}
            {(status === 'error' || status === 'draft') && <p>
              {status === 'error' && 'Submission could not be confirmed. Your message is still here. '}
              <a className="underline" href={draft}>Open your email app</a> to review and send it to {email}.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
