import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillInstagram } from "react-icons/ai";

const HIGHLIGHTS = [
  {
    label: "Current Role",
    value: "AI Researcher & Developer",
    meta: "Xonier Technologies · Noida",
  },
  {
    label: "Education",
    value: "M.Tech in AI & ML",
    meta: "BITS Pilani",
  },
  {
    label: "Community",
    value: "37K+ Developers",
    meta: "Darpan Decoded",
    handle: "@darpan.decoded",
    href: "https://www.instagram.com/darpan.decoded",
  },
];

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={{ span: 10, offset: 1 }} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>

            <div className="home-about-body intro-editorial">
              <p>
                I’m an <b className="purple">Applied AI Engineer</b> at{" "}
                <b className="purple">Xonier Technologies</b> (Noida), currently
                pursuing my <b className="purple">M.Tech in AI &amp; ML</b> from{" "}
                <b className="purple">BITS Pilani</b>. I focus on taking
                Generative AI from prototypes to reliable, production-ready
                systems.
              </p>

              <p>
                My core work revolves around{" "}
                <b className="purple">
                  LLMs, Hybrid RAG, Agentic Workflows (LangGraph &amp; MCP)
                </b>
                , and <b className="purple">Python / FastAPI</b> inference
                pipelines — backed by vector search (
                <b className="purple">pgvector, Pinecone</b>) and evaluation (
                <b className="purple">RAGAS, LangSmith</b>) across cloud APIs (
                <b className="purple">OpenAI, Gemini, Grok</b>) and locally
                hosted <b className="purple">Ollama</b> models.
              </p>

              <p>
                Beyond engineering, I run{" "}
                <b className="purple">Darpan Decoded</b>, a technical community
                of <b className="purple">37K+ developers</b> where I break down
                Generative AI, AI Agents, and System Design.
              </p>
            </div>

            <div className="intro-highlights" aria-label="Key highlights">
              {HIGHLIGHTS.map((item) => (
                <div className="intro-highlight-item" key={item.label}>
                  <span className="intro-highlight-label">{item.label}</span>
                  <span className="intro-highlight-value">{item.value}</span>
                  <span className="intro-highlight-meta">
                    {item.meta}
                    {item.href && (
                      <>
                        {" · "}
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="intro-highlight-link"
                        >
                          <AiFillInstagram className="intro-highlight-icon" />
                          {item.handle}
                        </a>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
