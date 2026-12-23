import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievements = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1, transition: { duration: 0.5 } }}
    className="py-12 font-titleFont"
  >
    <h2 className="mb-10 text-3xl md:text-4xl font-bold">Achievements</h2>
    <div className="flex flex-col gap-8 border-l-[6px] border-black border-opacity-30">
      <ResumeCard
        title="Star of the Month"
        subTitle="Tata Consultancy Services"
        result="4 awards"
        des="I received the Star of the Month award in December 2024, July 2025, November 2025 and April 2026."
      />
      <ResumeCard
        title="1,000 Coding Problems Solved"
        subTitle="Data Structures and Algorithms"
        result="5 platforms"
        des="I solved coding problems across LeetCode, GeeksforGeeks, HackerRank, CodeChef and Coding Ninjas."
      />
      <ResumeCard
        title="NIMCET 2021"
        subTitle="NIT MCA Common Entrance Test"
        result={<strong>AIR 144 | Category Rank 44</strong>}
        des="I secured admission to the MCA programme at NIT Tiruchirappalli through NIMCET."
      />
    </div>
  </motion.div>
);

export default Achievements;
