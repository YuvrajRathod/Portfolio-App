import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Insurance Policy Intelligence (RAG)',
    work: [
      'Built a chatbot that answers insurance questions using relevant passages from policy documents.',
      'Combined BM25 keyword search with vector search to find both exact policy terms and related concepts. Used LangChain to filter passages by metadata and ChromaDB to store OpenAI embeddings.',
    ],
  },
  {
    title: 'Multimodal Process Intelligence',
    work: [
      'Developed three services to process videos and process maps in PDF format, identify bottlenecks and suggest improvements.',
      'Transcribed audio with Whisper and analysed distinct video frames in parallel using Python and Azure OpenAI Vision. Validated the structure of the recommendations with Pydantic.',
    ],
  },
];

export default function ProfessionalExperience() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-titleFont text-2xl md:text-3xl text-white font-bold">Tata Consultancy Services</h2>
          <p className="mt-2 text-lightText">System Engineer · Generative AI / AI Engineering</p>
        </div>
        <p className="text-sm font-medium text-designColor">August 2024 – Present</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {projects.map(({ title, work }) => (
          <article key={title} className="rounded-lg shadow-shadowOne bg-black bg-opacity-20 p-5 xl:p-8">
            <h3 className="font-titleFont text-xl font-semibold text-white">{title}</h3>
            <ul className="mt-5 list-disc pl-5 space-y-3 text-lightText leading-7 marker:text-designColor">
              {work.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
