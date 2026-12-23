import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBriefcase, FiExternalLink } from 'react-icons/fi';
import ResumeCard from './ResumeCard';

const drive = id => 'https://drive.google.com/file/d/' + id + '/view?usp=drive_link';

const entries = [
  {
    title: 'Microsoft Certified: Power Platform Developer Associate',
    issuer: 'Microsoft · PL-400',
    detail: 'I earned this certification for developing solutions on Microsoft Power Platform.',
    url: drive('1pWkTrKlEkTd1TaWIyVSbZa-f2lU0M2qZ'),
  },
  {
    title: 'Basics of Python',
    issuer: 'Coding Ninjas Studio',
    date: '9 Sep 2023',
    detail: 'I completed a guided learning path covering Python variables, data types and basic input and output.',
    url: drive('1SfWVbNEiiMG5X0zf-gj7gcwn48AnkteO'),
  },
  {
    title: 'Data Structures & Algorithms Master Course',
    issuer: 'CodeHelp · Supreme Batch',
    date: '24 Jul 2023',
    detail: 'I completed a five-month course on data structures and algorithms with Love Babbar.',
    url: drive('1kaJGDTC2zTvMd6uzIiSAAOWN2M74vKge'),
  },
  {
    title: 'C++ for Problem Solving – 2',
    issuer: 'CodeChef',
    date: '18 Jul 2023',
    detail: 'I completed all lessons in the second part of CodeChef’s C++ problem-solving course.',
    url: drive('1PDa88w0qGVlSnktLYSKm4yTFftHz2CB-'),
  },
  {
    title: 'Full Stack Development Internship',
    issuer: 'SONNENTECHS · Indore',
    date: '23 Apr – 23 Jun 2023',
    detail: 'I worked on web applications using HTML, CSS, Bootstrap, JavaScript, React, Node.js and MongoDB.',
    icon: FiBriefcase,
    url: process.env.PUBLIC_URL + '/Internship-Certificate.pdf',
  },
];

export default function Certifications() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 font-titleFont">
      <h2 className="mb-6 md:mb-10 text-2xl md:text-4xl font-bold">Certifications &amp; Internship</h2>
      <div className="flex flex-col gap-5 md:gap-8 border-l-[6px] border-black border-opacity-30">
        {entries.map(({ title, issuer, date, detail, url, icon: Icon = FiAward }) => (
          <ResumeCard
            key={title}
            title={<span className="flex items-start gap-2 md:gap-3 text-lg md:text-2xl leading-snug"><Icon aria-hidden="true" className="mt-1 shrink-0 text-designColor" />{title}</span>}
            subTitle={issuer}
            result={date && <span className="text-center">{date}</span>}
            des={<>
              {detail}
              <span className="block mt-5">
                <a href={url} target="_blank" rel="noopener noreferrer"
                  aria-label={'View Certificate for ' + title + ' (opens in a new tab)'}
                  className="inline-flex items-center gap-2 px-2 sm:px-4 py-2.5 border border-current rounded-lg text-sm font-semibold text-designColor hover:underline">
                  View Certificate <FiExternalLink aria-hidden="true" />
                </a>
              </span>
            </>}
          />
        ))}
      </div>
    </motion.div>
  );
}
