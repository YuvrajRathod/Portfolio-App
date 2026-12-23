import React from 'react';
import { MarketMind, Telecom, StudentPortal, MyChat } from './ProjectPreviews';
import Title from '../layouts/Title';
import ProjectsCard from './ProjectsCard';

const projects = [
  {
    title: 'MarketMind AI',
    repo: 'MarketMind-AI',
    preview: MarketMind,
    description: 'Research agents compare Indian IPOs and stocks using market data, news and prospectuses. Readers can trace financial claims back to specific pages in the source documents.',
    stack: ['Python', 'Agno', 'FastAPI', 'Groq'],
  },
  {
    title: 'Telecom RAG Chatbot',
    repo: 'telecom-rag-chatbot',
    preview: Telecom,
    description: 'The chatbot searches FAQs, resolved support tickets and a telecom guide to answer questions about billing, connectivity, SIM cards and roaming.',
    stack: ['LangChain', 'ChromaDB', 'Groq', 'Streamlit'],
  },
  {
    title: 'Student Helping Portal',
    repo: 'Student-Portal',
    preview: StudentPortal,
    description: 'NIT Trichy students verify their campus email to share notes and placement experiences, list books for sale and report lost or found items.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'MyChat App',
    repo: 'MyChat-App',
    preview: MyChat,
    description: 'Users can see who’s online, exchange messages in real time and share files. Saved conversations let them pick up where they left off.',
    stack: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
  },
];

const Projects = () => (
  <section id="projects" className="w-full py-20 border-b border-gray-600">
    <div className="flex justify-center text-center">
      <Title title="AI & Full-Stack Development" des="My Projects" />
    </div>
    <div className="grid grid-cols-1 mdl:grid-cols-2 gap-6 xl:gap-10">
      {projects.map(project => <ProjectsCard key={project.repo} {...project} />)}
    </div>
  </section>
);

export default Projects;
