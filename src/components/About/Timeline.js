import React from "react";

const ITEMS = [
  {
    period: "2026 – 2028",
    title: "M.Tech in AI & ML",
    place: "BITS Pilani",
    note: "Pursuing",
  },
  {
    period: "Present",
    title: "Applied AI Engineer",
    place: "Xonier Technologies, Noida",
    note: "LLM pipelines · RAG · Agentic workflows",
  },
  {
    period: "Ongoing",
    title: "Founder, Darpan Decoded",
    place: "Technical community · 37K+ developers",
    note: "GenAI, AI Agents & System Design",
  },
  {
    period: "2021 – 2025",
    title: "B.Tech in CSE (AI & ML)",
    place: "ABES Engineering College, Ghaziabad",
    note: "Graduated",
  },
];

function Timeline() {
  return (
    <div className="about-timeline">
      <h2 className="about-timeline-title">Journey</h2>
      <ol className="about-timeline-list">
        {ITEMS.map((item) => (
          <li className="about-timeline-item" key={item.title}>
            <span className="about-timeline-dot" />
            <span className="about-timeline-period">{item.period}</span>
            <span className="about-timeline-role">{item.title}</span>
            <span className="about-timeline-place">{item.place}</span>
            <span className="about-timeline-note">{item.note}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Timeline;
