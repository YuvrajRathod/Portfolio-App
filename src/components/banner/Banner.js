import React, { useEffect, useState } from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { FaInstagram, FaLinkedin, FaGithub, FaJava, FaReact, FaPython } from 'react-icons/fa';
import { SiOpenai, SiLeetcode, SiGeeksforgeeks, SiFastapi } from 'react-icons/si';
import { FiDownload, FiArrowUpRight, FiLink } from 'react-icons/fi';
import portrait from '../../assets/images/yuvraj-blazer.webp';

const roles = ['Programmer', 'Generative AI Engineer', 'Problem Solver', 'Agentic AI Developer'];
const socials = [
  ['LinkedIn', FaLinkedin, 'https://www.linkedin.com/in/yuvraj-rathod-380798183/', '#0a83c6'],
  ['GitHub', FaGithub, 'https://github.com/YuvrajRathod'],
  ['LeetCode', SiLeetcode, 'https://leetcode.com/u/109_yuvraj26/', '#e39014'],
  ['GeeksforGeeks', SiGeeksforgeeks, 'https://www.geeksforgeeks.org/profile/109_yuvraj26', '#31984b'],
  ['Instagram', FaInstagram, 'https://www.instagram.com/yuvraj_rathod26/', '#e44079'],
];
const stack = [
  ['Python', FaPython, 'https://www.python.org/', '#387db3'],
  ['LangChain', FiLink, 'https://www.langchain.com/'],
  ['OpenAI', SiOpenai, 'https://openai.com/'],
  ['FastAPI', SiFastapi, 'https://fastapi.tiangolo.com/', '#009688'],
  ['Java', FaJava, 'https://www.java.com/', '#dc5334'],
  ['React', FaReact, 'https://react.dev/', '#00afd3'],
];

function IconGroup({label, items}) {
  return <div className="icon-group">
    <h2>{label}</h2>
    <div>{items.map(([name, Icon, url, color]) => {
      const Tag = url ? 'a' : 'span';
      const props = url ? {href:url, target:'_blank', rel:'noopener noreferrer'} : {role:'img'};
      return <Tag key={name} {...props} aria-label={name} title={name} style={{color}}>
        <Icon aria-hidden="true"/>
      </Tag>;
    })}</div>
  </div>;
}

function TypingRole() {
  const [text] = useTypewriter({words:roles, loop:true, typeSpeed:20, deleteSpeed:10, delaySpeed:2000});
  return <div className="typing-role">
    <span className="sr-only">{roles.join(', ')}</span>
    {roles.map(role => <span aria-hidden="true" className="role-space" key={role}>{role}|</span>)}
    <span className="typed" aria-hidden="true">{text}<Cursor cursorColor="#ff014f"/></span>
    <span className="still" aria-hidden="true">{roles[1]}</span>
  </div>;
}

const resumeUrl = process.env.PUBLIC_URL + '/Yuvraj_Rathod_Resume.pdf';

function ResumeDownload() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(resumeUrl, {method: 'HEAD', signal: controller.signal})
      .then(response => {
        if (response.ok && response.headers.get('content-type')?.includes('application/pdf')) {
          setAvailable(true);
        }
      })
      .catch(() => { /* Keep the download hidden when offline or unavailable. */ });
    return () => controller.abort();
  }, []);
  return available ? (
    <a href={resumeUrl} download="Yuvraj_Rathod_Resume.pdf"><FiDownload/> Download Resume</a>
  ) : null;
}

export default function Banner() {
  return <section id="home" className="intro-grid">
    <div className="intro-copy">
      <p className="welcome">Welcome To My World</p>
      <h1>Hi, I'm <span>Yuvraj Rathod</span></h1>
      <TypingRole/>
      <p className="summary">I'm a Generative AI Engineer at Tata Consultancy Services (TCS) with 2+ years of experience building AI-powered applications. I specialize in Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Agentic AI, and multimodal AI solutions. With a strong foundation in backend development and problem-solving, I enjoy building intelligent applications that solve real-world problems. I hold a Master of Computer Applications (MCA) from NIT Trichy.</p>
      <div className="hero-actions">
        <ResumeDownload/>
        <a href="#contact">Contact Me <FiArrowUpRight/></a>
      </div>
      <div className="hero-icons">
        <IconGroup label="Find Me On" items={socials}/>
        <IconGroup label="Tech Stack" items={stack}/>
      </div>
    </div>
    <div className="portrait"><img src={portrait} width="1086" height="1448" alt="Yuvraj Rathod"/></div>
  </section>;
}
