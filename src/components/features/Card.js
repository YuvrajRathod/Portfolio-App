import React from 'react';
import { HiArrowRight } from 'react-icons/hi';

const Card = ({ item: { title, des, icon: Icon } }) => (
  <article className="group w-full rounded-lg shadow-shadowOne bg-gradient-to-r from-bodyColor to-[#202327] hover:bg-gradient-to-b hover:from-black hover:to-[#1e2024] px-5 py-7 md:px-12 md:py-10">
    <div className="relative motion-safe:md:group-hover:-translate-y-4 motion-safe:transition-transform duration-500">
      <Icon aria-hidden="true" className="text-4xl md:text-5xl text-designColor mb-6" />
      <h2 className="text-xl md:text-2xl font-titleFont font-bold text-gray-300">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-lightText">{des}</p>
      <HiArrowRight
        aria-hidden="true"
        className="hidden md:block absolute top-full mt-3 text-2xl text-designColor opacity-0 group-hover:opacity-100 motion-safe:transition-opacity duration-500"
      />
    </div>
  </article>
);

export default Card;
