import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const FEATURED = [
  {
    title: 'Curated catalogue',
    text: 'Sixteen hand picked gifts across stationery, kitchen, fitness, home and more.',
  },
  {
    title: 'Search by category',
    text: 'Filter the shop by category or run a free text search from a single box.',
  },
  {
    title: 'Reviews with sentiment',
    text: 'Every review is scored positive or negative so shoppers know what to expect.',
  },
];

export default function LandingPage() {
  return (
    <main className="landing">
      <section className="hero">
        <p className="hero-eyebrow">IBM Full Stack Capstone</p>
        <h1 className="hero-title">The Gift Shop</h1>
        <p className="hero-tagline">
          A curated gift catalogue built with React, Express and MongoDB - find the
          perfect present, search by category and read what other shoppers thought.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/register">
            Get Started
          </Link>
          <Link className="button button-ghost" to="/gifts">
            Browse Gifts
          </Link>
        </div>
      </section>

      <section className="features">
        {FEATURED.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
