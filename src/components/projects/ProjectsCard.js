import React from 'react';
import { BsGithub } from 'react-icons/bs';
import { FiArrowUpRight } from 'react-icons/fi';

const ProjectsCard = ({ title, description, repo, stack, preview: Preview }) => (
  <article className="flex flex-col gap-5 p-5 xl:p-8 rounded-lg shadow-shadowOne bg-gradient-to-br from-bodyColor to-[#1c1e22]">
    <div className="project-preview"><Preview /></div>
    <div className="project-heading flex items-center justify-between gap-2">
      <h3 className="font-titleFont text-xl xl:text-2xl font-semibold text-white">{title}</h3>
      <a
        href={`https://github.com/YuvrajRathod/${repo}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${title} on GitHub`}
        className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 py-2 text-sm text-gray-300 hover:text-designColor focus-visible:outline focus-visible:outline-designColor"
      >
        <BsGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>
    <div className="flex-1">
      <p className="text-base leading-7 text-lightText">{description}</p>
    </div>
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {stack.map(tech => (
        <li key={tech} className="rounded-md border border-gray-700 px-3 py-1 text-sm text-gray-300">{tech}</li>
      ))}
    </ul>
  </article>
);

export default ProjectsCard;
