import React, { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { SiMedium } from "react-icons/si";

const MEDIUM_PROFILE_URL = "https://medium.com/@darpandecoded";

const ARTICLES = [
  {
    tag: "AI Research",
    title:
      "The 17 AI Research Papers That Can Put You Ahead of 95% of AI Professionals",
    subtitle:
      "Essential reading list covering AI, LLMs, RAG, Computer Vision, and Generative AI.",
    date: "Sep 20",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/the-17-ai-research-papers-that-can-put-you-ahead-of-95-of-ai-professionals-56c47c42e9e2",
  },
  {
    tag: "RAG Systems",
    title:
      "7 Advanced RAG Architectures Every AI Developer Must Know: A Complete Guide",
    subtitle:
      "Moving beyond basic retrieval to production-grade RAG patterns and architectures.",
    date: "Sep 23",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/7-advanced-rag-architectures-every-ai-developer-must-know-a-complete-guide-36a456b38da1",
  },
  {
    tag: "LLM Systems",
    title:
      "Your LLM Gets the Same Question 100 Different Ways. How Do You Design a Cache for It?",
    subtitle:
      "Why normal caching fails for LLMs and how semantic caching solves it.",
    date: "Aug 27",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/your-llm-gets-the-same-question-100-different-ways-how-do-you-design-a-cache-for-it-d5a6279d10d0",
  },
  {
    tag: "RAG Architecture",
    title: "Graph RAG vs Vector RAG",
    subtitle:
      "Decoded #004: Breaking down how real AI retrieval systems compare and scale.",
    date: "Sep 23",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/graph-rag-vs-vector-rag-bfd2079e9e68",
  },
  {
    tag: "RAG Systems",
    title: "Vector RAG vs Vectorless RAG: A Complete Guide",
    subtitle:
      "Understanding when embeddings shine and when vectorless retrieval wins.",
    date: "Sep 24",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/vector-rag-vs-vectorless-rag-a-complete-guide-bce1fc4e8ec5",
  },
  {
    tag: "System Design",
    title: "Developing a Simple URL Shortener, Then Scaling It to Millions",
    subtitle:
      "Decoded #006: Breaking down how real distributed systems handle scale.",
    date: "Sep 26",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/developing-a-simple-url-shortener-then-scaling-it-to-millions-ce88bcf7dfc6",
  },
  {
    tag: "System Design",
    title: "Why Does Your Database Slow Down When You Add More Servers?",
    subtitle:
      "Decoded #003: Bottlenecks, connection limits, and scaling databases properly.",
    date: "Aug 28",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/why-does-your-database-slow-down-when-you-add-more-servers-47f0620d5654",
  },
  {
    tag: "System Design",
    title: "What Really Happens When You Type google.com?",
    subtitle:
      "Decoded #001: DNS, TLS, TCP, and the full request lifecycle under the hood.",
    date: "Aug 27",
    author: "Darpan Sharma",
    url: "https://medium.com/@darpandecoded/what-really-happens-when-you-type-google-com-887f17826c64",
  },
];

const INITIAL_COUNT = 4;

function TechBlogs() {
  const [showAll, setShowAll] = useState(false);
  const visibleArticles = showAll ? ARTICLES : ARTICLES.slice(0, INITIAL_COUNT);

  return (
    <div className="tech-blogs-section">
      <div className="tech-blogs-header">
        <div className="tech-blogs-heading-wrap">
          <h1
            className="project-heading"
            style={{ paddingTop: 0, marginBottom: "4px" }}
          >
            Technical <strong className="purple">Writing</strong>
          </h1>
          <p className="tech-blogs-byline">
            Articles on AI, RAG &amp; System Design by{" "}
            <span className="purple">Darpan Sharma</span>
          </p>
        </div>
        <a
          href={MEDIUM_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="tech-blogs-profile-link"
        >
          <SiMedium /> @darpandecoded <FiArrowUpRight />
        </a>
      </div>

      <div className="tech-blogs-list">
        {visibleArticles.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="tech-blog-row"
          >
            <div className="tech-blog-content">
              <div className="tech-blog-top">
                <span className="tech-blog-tag">{post.tag}</span>
                <span className="tech-blog-title">{post.title}</span>
              </div>
              <p className="tech-blog-subtitle">{post.subtitle}</p>
            </div>
            <div className="tech-blog-meta">
              <span className="tech-blog-author">
                {post.author} · {post.date}
              </span>
              <FiArrowUpRight className="tech-blog-arrow" />
            </div>
          </a>
        ))}
      </div>

      {ARTICLES.length > INITIAL_COUNT && (
        <div className="tech-blogs-footer">
          <button
            type="button"
            className="tech-blogs-toggle"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show fewer articles"
              : `View all ${ARTICLES.length} articles`}
          </button>
        </div>
      )}
    </div>
  );
}

export default TechBlogs;
