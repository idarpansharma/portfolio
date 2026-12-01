import React from "react";

const GROUPS = [
  {
    title: "AI & LLM",
    skills: [
      "LLMs",
      "Hybrid RAG",
      "Reranking",
      "LangChain",
      "LangGraph",
      "MCP",
      "Agentic Workflows",
      "RAGAS",
      "LangSmith",
      "Ollama",
    ],
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "REST APIs", "Multi-tenant Systems"],
  },
  {
    title: "Data & Vector Search",
    skills: ["pgvector", "Pinecone", "Semantic Search", "SQL"],
  },
  {
    title: "Frontend & Cloud",
    skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "AWS", "Git"],
  },
];

function SkillGroups() {
  return (
    <div className="skill-groups">
      {GROUPS.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3 className="skill-group-title">{group.title}</h3>
          <div className="skill-group-chips">
            {group.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillGroups;
