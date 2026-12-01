import React from "react";
import macOs from "../../Assets/TechIcons/Apple MacOSX.svg";
import chrome from "../../Assets/TechIcons/Google Chrome.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";

const GROUPS = [
  {
    title: "AI Development",
    tools: [
      "Antigravity",
      "Claude Code",
      "Cursor",
      "Gemini CLI",
      "Ollama",
      "Hugging Face",
      "Jupyter",
    ],
  },
  {
    title: "Build & Deploy",
    tools: ["Docker", "Git & GitHub", "Postman", "Vercel", "AWS", "Linux / Bash"],
  },
  {
    title: "Observability & Eval",
    tools: ["LangSmith", "RAGAS", "Swagger / OpenAPI", "Chrome DevTools"],
  },
  {
    title: "Daily Setup",
    tools: [
      { name: "VS Code", icon: vsCode },
      { name: "macOS", icon: macOs },
      { name: "Google Chrome", icon: chrome },
      { name: "Notion" },
    ],
  },
];

function Toolstack() {
  return (
    <div className="skill-groups">
      {GROUPS.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3 className="skill-group-title">{group.title}</h3>
          <div className="skill-group-chips">
            {group.tools.map((tool) => {
              const name = typeof tool === "string" ? tool : tool.name;
              const icon = typeof tool === "string" ? null : tool.icon;
              return (
                <span className="skill-chip" key={name}>
                  {icon && (
                    <img src={icon} alt="" className="skill-chip-icon" />
                  )}
                  {name}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Toolstack;
