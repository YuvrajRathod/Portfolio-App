import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { FiMail, FiMapPin, FiDownload, FiArrowUp } from 'react-icons/fi';
import portrait from '../../assets/images/yuvraj-blazer.webp';
import { navLinksdata } from '../../constants';

const profiles = [
  ['LinkedIn', FaLinkedin, 'https://www.linkedin.com/in/yuvraj-rathod-380798183/', '#0a66c2'],
  ['GitHub', FaGithub, 'https://github.com/YuvrajRathod', '#10192b'],
  ['Instagram', FaInstagram, 'https://www.instagram.com/yuvraj_rathod26/', '#c13584'],
];
const email = 'yuvrajsanjayrathod@gmail.com';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="grid gap-10 py-12 mdl:grid-cols-2 lgl:grid-cols-[1.2fr_0.7fr_1.1fr]">
        <div className="mdl:col-span-2 lgl:col-span-1">
          <div className="flex gap-4 items-center">
            <span className="profile-crop w-16 md:w-20"><img src={portrait} alt="" /></span>
            <div>
              <h2 className="text-xl xl:text-2xl font-bold">Yuvraj Rathod</h2>
              <p className="text-sm xl:text-base mt-1">Generative AI Engineer</p>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            {profiles.map(([label, Icon, url, color]) => (
              <a key={label} aria-label={label} href={url} target="_blank" rel="noopener noreferrer"
                className="grid place-items-center bg-white rounded-lg w-12 h-12 shadow-md text-2xl motion-safe:hover:-translate-y-1 transition-transform">
                <Icon color={color} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Quick links">
          <h3 className="font-bold uppercase tracking-wide mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinksdata.map(({title, link}) => <li key={link}><a href={'#'+link}>{title}</a></li>)}
          </ul>
        </nav>
        <div className="min-w-0">
          <h3 className="font-bold uppercase tracking-wide mb-4">Get in Touch</h3>
          <a className="flex items-center gap-3 text-sm xl:text-base" href={'mailto:'+email}>
            <FiMail className="shrink-0" aria-hidden="true" />{email}
          </a>
          <p className="flex items-center gap-3 mt-3"><FiMapPin aria-hidden="true" />Indore, India</p>
          <a className="footer-download inline-flex items-center gap-2 mt-6 border border-current font-semibold rounded-lg px-4 py-3"
            href={process.env.PUBLIC_URL + '/Yuvraj_Rathod_Resume.pdf'} download="Yuvraj_Rathod_Resume.pdf">
            <FiDownload aria-hidden="true" />Download Resume
          </a>
        </div>
      </div>
      <div className="footer-bottom flex flex-wrap justify-between gap-4 border-t py-6 text-sm font-semibold">
        <p>© {new Date().getFullYear()} Yuvraj Rathod</p>
        <a href="#top" className="inline-flex items-center gap-2">Back to top <FiArrowUp className="text-designColor" aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
