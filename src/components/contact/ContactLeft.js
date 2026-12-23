import React from 'react';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import contactImg from '../../assets/images/contact/contactImg.png';

export const email = 'yuvrajsanjayrathod@gmail.com';

export default function ContactLeft() {
  return (
    <div className="min-w-0 bg-gradient-to-r from-[#1e2024] to-[#23272b] p-5 lgl:p-8 rounded-lg shadow-shadowOne">
      <img className="w-full h-48 object-cover rounded-lg mb-6" src={contactImg} alt="Two people reaching out for a handshake" />
      <h3 className="text-2xl font-bold text-white">Yuvraj Rathod</h3>
      <p className="font-semibold text-designColor mt-1">Generative AI Engineer</p>
      <p className="my-5 leading-7">I build AI assistants that answer questions from documents and analyse business workflows. If you’re hiring or have a project in mind, I’d love to hear from you.</p>
      <div className="flex flex-col gap-3 text-sm">
        <span className="flex items-center gap-3"><FiMapPin aria-hidden="true" />Indore, India</span>
        <a className="flex items-center gap-3 hover:underline" href="tel:+919926587480"><FiPhone aria-hidden="true" />+91 99265 87480</a>
        <a className="flex items-center gap-3 hover:underline" href={'mailto:' + email}><FiMail className="shrink-0" aria-hidden="true" />{email}</a>
      </div>
    </div>
  );
}
