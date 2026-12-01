import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi, I’m <span className="purple">Darpan Sharma</span> from{" "}
            <span className="purple">Noida, India</span>. I work as an{" "}
            <span className="purple">Applied AI Engineer</span> at{" "}
            <span className="purple">Xonier Technologies</span>, and I’m
            pursuing my <span className="purple">M.Tech in AI &amp; ML</span>{" "}
            at <span className="purple">BITS Pilani</span>.
          </p>
          <p style={{ textAlign: "justify" }}>
            I got into AI because I wanted to build software that can reason,
            not just respond. That curiosity turned into shipping real
            systems: multi-tenant LLM pipelines, semantic matching engines and
            production inference APIs. Alongside the work, I share what I
            learn with <span className="purple">37K+ developers</span> through{" "}
            <span className="purple">Darpan Decoded</span>.
          </p>

          <p>Outside of work, I’m passionate about:</p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Exploring the latest in LLMs and AI architectures
            </li>
            <li className="about-activity">
              <ImPointRight /> Building smart systems and automations
            </li>
            <li className="about-activity">
              <ImPointRight /> Technology and content creation
            </li>
          </ul>

          <p className="about-quote">
            "Designing intelligent systems that bridge ideas to reality!"
          </p>
          <footer className="blockquote-footer">Darpan</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
