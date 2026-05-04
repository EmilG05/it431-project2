
import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product | null;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(product?.title ?? '');
  const [platform, setPlatform] = useState(product?.platform ?? '');
  const [genre, setGenre] = useState(product?.genre ?? '');
  const [release_year, setReleaseYear] = useState(product?.release_year ?? new Date().getFullYear());
  const [rating, setRating] = useState(product?.rating ?? 5);

  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !platform.trim() || !genre.trim()) {
      setError('Title, platform, and genre are required.');
      return;
    }

    onSave({ title, platform, genre, release_year, rating });
  }

  return (
    <div>
      <h2>{product ? 'Edit Game' : 'Add New Game'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          Platform (e.g., PC, PS5, Switch)
          <input
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            required
          />
        </label>

        <label>
          Genre
          <input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
        </label>

        <label>
          Release Year
          <input
            type="number"
            value={release_year}
            onChange={(e) => setReleaseYear(Number(e.target.value))}
            required
          />
        </label>

        <label>
          Rating (1-10)
          <input
            type="number"
            min={1}
            max={10}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            required
          />
        </label>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="primary" type="submit">
            {product ? 'Save Changes' : 'Add Game'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}