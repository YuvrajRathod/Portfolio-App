import React, { useState } from 'react';
import Title from '../layouts/Title';
import ProfessionalExperience from './ProfessionalExperience';
import Skills from './Skills';
import Education from './Education';
import Certifications from './Certifications';
import Achievements from './Achievements';

const tabs = [
  ['Professional Experience', ProfessionalExperience],
  ['Professional Skills', Skills],
  ['Education', Education],
  ['Certifications', Certifications],
  ['Achievements', Achievements],
];

export default function Resume() {
  const [active, setActive] = useState(0);
  const Panel = tabs[active][1];

  function navigate(event, index) {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.parentElement.children[next].focus();
  }

  return (
    <section id="resume" className="w-full py-20 border-b border-gray-600">
      <div className="flex justify-center text-center">
        <Title title="Experience, skills and education" des="My Resume" />
      </div>
      <div role="tablist" aria-label="Resume sections" className="grid grid-cols-2 lg:grid-cols-5">
        {tabs.map(([label], index) => (
          <button
            type="button"
            key={label}
            id={`resume-tab-${index}`}
            role="tab"
            aria-controls="resume-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}
            className={`resumeLi px-2 !text-base xl:!text-lg focus-visible:outline focus-visible:outline-designColor ${index === 0 ? 'col-span-2 lg:col-span-1' : ''} ${active === index ? 'border-designColor !rounded-lg !text-white' : 'border-transparent'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="resume-panel" role="tabpanel" aria-labelledby={`resume-tab-${active}`} tabIndex={0}>
        <Panel />
      </div>
    </section>
  );
}
