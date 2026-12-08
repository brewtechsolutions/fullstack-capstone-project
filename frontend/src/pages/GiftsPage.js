import React, { useEffect, useState } from 'react';

const CATEGORIES = ['All', 'Stationery', 'Books', 'Electronics', 'Home', 'Kitchen', 'Fitness', 'Hands', 'Garden', 'Gift Cards'];

export default function GiftsPage() {
  const [gifts, setGifts] = useState([]);
  const [category, setCategory] = useState('All');
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');

      try {
        const query = keyword ? `?q=${encodeURIComponent(keyword)}` : '';
        const path = category === 'All' ? '/search/keyword' : '/search';

        const response = await fetch(`${path}${query}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Could not load gifts');
        }

        if (!cancelled) setGifts(data);
      } catch (loadError) {
        if (!cancelled) setError(loadError.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [category, keyword]);

  return (
    <main className="gifts-page">
      <header className="gifts-header">
        <h1>The catalogue</h1>
        <input
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search gifts by name..."
          aria-label="Search gifts"
        />
      </header>

      <nav className="category-filter" aria-label="Gift categories">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            className={item === category ? 'chip active' : 'chip'}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      {loading ? <p className="status">Loading gifts...</p> : null}
      {error ? <p className="status error">{error}</p> : null}
      {!loading && !error && gifts.length === 0 ? (
        <p className="status">No gifts matched that search.</p>
      ) : null}

      <section className="gift-grid">
        {gifts.map((gift) => (
          <article className="gift-card" key={gift._id}>
            <img src={`${import.meta.env.BASE_URL}images/${gift.image.split('/').pop()}`} alt={gift.name} />
            <div className="gift-body">
              <span className="gift-category">{gift.category}</span>
              <h2>{gift.name}</h2>
              <p>{gift.description}</p>
              <span className="gift-price">${gift.price.toFixed(2)}</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
