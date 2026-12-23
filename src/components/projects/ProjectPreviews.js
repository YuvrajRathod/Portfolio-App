import React from 'react';
import dashboard from './marketmind.webp';
import campus from './campus.webp';
import mark from './mark.svg';
import chatLogo from './mychat.webp';
import './previews.css';

export function MarketMind() {
  return <img loading="lazy" className="w-full h-full object-cover object-top" src={dashboard} alt="MarketMind AI research dashboard" />;
}

export function Telecom() {
  const samples = ['Why is my mobile internet so slow?', 'My calls keep dropping — what should I do?', 'How do I activate international roaming?', 'Why is my bill higher than usual this month?', 'How do I enable Wi-Fi calling?'];
  return <div className="tele-screen" role="img" aria-label="Telecom chatbot homepage preview">
    <div className="tele-side">
      <strong>📡 Telecom Support</strong>
      <div>RAG Chatbot by Yuvraj Rathod</div>
      <hr />
      <b>Sample questions</b>
      <div>Click one to send it instantly.</div>
      {samples.map(q => <div className="tele-question" key={q}>{q}</div>)}
    </div>
    <div className="tele-main">
      <strong>Customer Care Assistant</strong>
      Ask me anything about your mobile service — connectivity, billing, SIM, roaming, and more.
      <div>Describe your issue… <span className="float-right">↑</span></div>
    </div>
  </div>;
}

export function StudentPortal() {
  return <div className="student-screen" role="img" aria-label="Student Portal campus homepage preview">
    <div className="student-nav"><img src={mark} alt="" /> <b>Student Portal</b>
      <span>Book Store　　 Lost &amp; Found　　 Placements　　 Academics</span> Log in <b className="student-cta">Sign up</b>
    </div>
    <img className="student-art" src={campus} alt="" loading="lazy" />
    <div className="student-intro">
      <b>━━　 NIT TIRUCHIRAPPALLI</b>
      <div>Campus life,<br/><em>in one place.</em></div>
      Exchange books, find lost items, share notes and get placement tips from fellow NIT Trichy students.
      <footer><span className="student-cta">Get started　→</span>　 About the portal</footer>
    </div>
  </div>;
}

export function MyChat() {
  return <div className="chat-screen" role="img" aria-label="MyChat sign-in page preview">
    <div>
      <section>
        <strong>Use MyChat WebApp on your Computer</strong>
        1. Open MyChat on your Computer.<br/>
        2. Tap on Gmail Account.<br/>
        3. Select Gmail Account.<br/>
        4. Open Your Account on MyChat App and Enjoy it.
        <b>Created by YUVRAJ RATHOD</b>
      </section>
      <div><img src={chatLogo} alt="" loading="lazy" /><span>Sign in with Google</span></div>
    </div>
  </div>;
}
