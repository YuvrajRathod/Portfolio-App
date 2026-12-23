import React, { useEffect, useState } from 'react';
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import portrait from '../../assets/images/yuvraj-blazer.webp';
import { navLinksdata } from '../../constants';
import './theme.css';

function getTheme() {
  try { return localStorage.getItem('yuvi-theme') === 'dark'; }
  catch { return false; }
}

export default function Navbar() {
  const [dark, setDark] = useState(getTheme);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('yuvi-theme', theme); } catch { /* Storage is optional. */ }
  }, [dark]);
  useEffect(() => {
    const sections = navLinksdata.map(({link}) => document.getElementById(link)).filter(Boolean);
    function update() {
      const current = sections.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .32);
      setActive(current.length ? current[current.length - 1].id : 'home');
    }
    update();
    window.addEventListener('scroll', update, {passive:true});
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header id="top" className="topbar" onKeyDown={e => {
      if (open && e.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle').focus(); }
    }}>
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="profile-crop"><img src={portrait} alt="" /></span> YUVI
      </a>
      <button className="theme-button" type="button" onClick={() => setDark(!dark)}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
        {dark ? <FiSun/> : <FiMoon/>}
      </button>
      <button id="menu-toggle" type="button" aria-label="Navigation menu" aria-expanded={open}
        aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
      <nav id="main-nav" className={open ? 'expanded' : ''} aria-label="Main">
        {navLinksdata.map(({link,title}) => (
          <a key={link} href={'#'+link} onClick={() => setOpen(false)}
            aria-current={active === link ? 'location' : undefined}>{title}</a>
        ))}
      </nav>
    </header>
  );
}
