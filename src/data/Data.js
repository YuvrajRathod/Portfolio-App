import { FiMessageSquare, FiGitBranch, FiVideo, FiServer, FiCode, FiLayout } from 'react-icons/fi';

export const featuresData = [
  {
    id: 'rag',
    icon: FiMessageSquare,
    title: 'Generative AI & RAG',
    des: 'I build chatbots that answer questions from policy documents. I combine keyword search with embeddings to find relevant clauses even when users phrase things differently.',
  },
  {
    id: 'agents',
    icon: FiGitBranch,
    title: 'Agentic AI',
    des: 'In MarketMind AI, I coordinate agents that research stocks, IPOs and news. I also build MCP tools that let assistants check leave balances and submit requests.',
  },
  {
    id: 'multimodal',
    icon: FiVideo,
    title: 'Multimodal AI',
    des: 'I use Whisper and vision models to analyse recorded workflows. I compare the steps in each video with process maps in PDFs to spot bottlenecks.',
  },
  {
    id: 'backend',
    icon: FiServer,
    title: 'Backend Development',
    des: 'I build REST APIs with Python and FastAPI or Java and Spring Boot. I validate requests, connect services to databases and handle errors from downstream systems.',
  },
  {
    id: 'problem-solving',
    icon: FiCode,
    title: 'Problem Solving',
    des: 'I’ve solved 1,000 coding problems across five platforms. I compare algorithms, test edge cases and choose data structures based on time and memory requirements.',
  },
  {
    id: 'full-stack',
    icon: FiLayout,
    title: 'Full Stack Development',
    des: 'I build web apps with React, Node.js, Express and MongoDB. In MyChat, I use Socket.IO to deliver messages and update online status in real time.',
  },
];
