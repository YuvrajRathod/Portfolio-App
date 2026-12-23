import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import ResumeCard from './ResumeCard';

const education = [
  {
    title: 'Master of Computer Applications (MCA)',
    subTitle: 'National Institute of Technology, Tiruchirappalli (NIT Trichy) · 2021 – 2024',
    result: '7.29 CGPA',
    des: 'I studied data structures, algorithms, database management, operating systems and software engineering. I applied these concepts while building the Student Helping Portal and MyChat App.',
  },
  {
    title: 'Bachelor of Science (Computer Science)',
    subTitle: 'Devi Ahilya Vishwavidyalaya, Indore · 2017 – 2020',
    result: '72.84%',
    des: 'I studied programming, mathematics, computer architecture and database systems, developing my analytical and problem-solving skills.',
  },
  {
    title: 'Higher Secondary Education (Class XII)',
    subTitle: 'Gayatri Shiksha Niketan, Khargone, Madhya Pradesh · 2016 – 2017',
    result: '76.60%',
    des: 'I completed Class XII in Khargone before pursuing a degree in computer science at Devi Ahilya Vishwavidyalaya.',
  },
];

export default function Education() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont">
      <p className="text-sm text-designColor tracking-[4px] font-bold">2016 – 2024</p>
      <h2 className="mt-4 mb-10 text-3xl md:text-4xl font-bold">Education</h2>
      <div className="flex flex-col gap-8 border-l-[6px] border-black border-opacity-30">
        {education.map(({ title, ...details }) => (
          <ResumeCard key={title} {...details} title={
            <span className="flex items-start gap-3">
              <FaGraduationCap aria-hidden="true" className="mt-1 shrink-0 text-designColor" />
              {title}
            </span>
          } />
        ))}
      </div>
    </motion.div>
  );
}
