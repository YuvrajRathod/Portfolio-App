import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiSearch, FiCode, FiLayers, FiServer, FiTool } from 'react-icons/fi';

const groups = [
  {
    title: 'Generative AI',
    icon: FiCpu,
    skills: ['LLMs', 'Prompt Engineering', 'Azure OpenAI', 'OpenAI APIs', 'Multimodal AI', 'Vision LLMs'],
  },
  {
    title: 'RAG & Search',
    icon: FiSearch,
    skills: ['RAG', 'Hybrid Search', 'BM25', 'Semantic Vector Search', 'Metadata Filtering', 'Embeddings (text-embedding-3-large)'],
  },
  {
    title: 'Programming & Fundamentals',
    icon: FiCode,
    skills: ['Python', 'Java', 'SQL', 'async/await', 'OOP', 'Data Structures & Algorithms', 'DBMS'],
  },
  {
    title: 'AI Frameworks & Tools',
    icon: FiLayers,
    skills: ['LangChain', 'ChromaDB', 'Whisper', 'Pydantic'],
  },
  {
    title: 'Backend & Databases',
    icon: FiServer,
    skills: ['REST APIs', 'Microservices', 'Spring Boot', 'Hibernate', 'MySQL'],
  },
  {
    title: 'Development & Operations',
    icon: FiTool,
    skills: ['Git', 'GitHub', 'Postman', 'Maven', 'OpenShift', 'Splunk', 'ServiceNow', 'Jira', 'Agile'],
  },
];

export default function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 mdl:grid-cols-2 xl:grid-cols-3 gap-6 py-12"
    >
      {groups.map(({ title, icon: Icon, skills }) => (
        <section key={title} className="min-w-0 rounded-lg shadow-shadowOne bg-black bg-opacity-20 p-5 lgl:p-6">
          <h2 className="flex items-center gap-3 font-titleFont text-lg font-semibold text-white">
            <Icon aria-hidden="true" className="shrink-0 text-designColor text-2xl" />
            {title}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {skills.map(skill => (
              <li key={skill} className="max-w-full break-words rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-300">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </motion.div>
  );
}
