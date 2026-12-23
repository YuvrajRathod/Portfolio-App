import React from 'react';
import Title from '../layouts/Title';
import ContactLeft, { email } from './ContactLeft';

function compose(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [data.get('message'), '', data.get('name'), data.get('email'), data.get('phone')].join('\r\n').trim();
  window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(data.get('subject')) + '&body=' + encodeURIComponent(body);
}

export default function Contact() {
  return (
    <section id="contact" className="w-full py-20 border-b border-black">
      <div className="text-center"><Title title="Contact" des="Get in Touch" /></div>
      <div className="grid gap-8 lgl:grid-cols-[2fr_3fr]">
        <ContactLeft />
        <form onSubmit={compose} className="min-w-0 flex flex-col gap-5 bg-gradient-to-r from-[#1e2024] to-[#23272b] p-5 lgl:p-8 rounded-lg shadow-shadowOne">
          <div className="grid md:grid-cols-2 gap-5">
            <label>Your name<input className="contactInput mt-2" name="name" autoComplete="name" required maxLength={80} /></label>
            <label>Phone (optional)<input className="contactInput mt-2" name="phone" autoComplete="tel" type="tel" maxLength={24} /></label>
          </div>
          <label>Email address<input className="contactInput mt-2" type="email" name="email" autoComplete="email" required maxLength={180} /></label>
          <label>Subject<input className="contactInput mt-2" name="subject" required maxLength={120} /></label>
          <label>Message<textarea className="contactTextArea mt-2" name="message" rows={5} required maxLength={1200} /></label>
          <p className="text-sm">This opens a draft in your email app. Review it there and press Send.</p>
          <button type="submit" className="rounded-lg border border-current py-3 font-semibold text-designColor">Open email draft</button>
        </form>
      </div>
    </section>
  );
}
