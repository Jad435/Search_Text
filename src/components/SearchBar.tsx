import React, { useState } from "react";
import {articles, type Article } from "../data/Articales";
import "./searchBar.css";

const highlightText = (text: string, term: string): string => {
  if (!term.trim()) return text;

  const regex = new RegExp(`(${term})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
};

const TextSearch: React.FC = () => {
  const [query, setQuery] = useState<string>("");

  const filtered: Article[] = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.content.toLowerCase().includes(query.toLowerCase())
  );

  const clearInput = (): void => setQuery("");

  return (
    <div className="container">
      <h1 className="search-title">Search</h1>

      <div className="input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query.length > 0 && (
          <button className="clear-btn" onClick={clearInput}>
            ⓧ
          </button>
        )}
      </div>

      <p className="count-text">
        <strong>{filtered.length}</strong> <span>posts</span> were found.
      </p>

      <div className="results">
        {filtered.map((a) => (
          <div key={a.id} className="article-card">
            <h2
              className="article-title"
              dangerouslySetInnerHTML={{
                __html: highlightText(a.title, query),
              }}
            />

            <p className="article-date">{a.date}</p>

            <p
              className="article-content"
              dangerouslySetInnerHTML={{
                __html: highlightText(a.content, query),
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextSearch;
