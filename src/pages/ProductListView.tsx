

import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Product } from '../types';
import ProductForm from '../components/ProductForm';

interface Props {
  user: User | null;
}

export default function ProductListView({ user }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from('games')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) setError(error.message);
    else setProducts(data ?? []);

    setLoading(false);
  }

  async function handleAdd(data: Partial<Product>) {
    if (!user) return;

    const { error } = await supabase
      .from('games')
      .insert([{ ...data, user_id: user.id }]);

    if (error) { 
      alert(error.message); 
      return; 
    }
    setShowForm(false);
    fetchProducts();
  }

  async function handleEdit(data: Partial<Product>) {
    if (!editing) return;

    const { error } = await supabase
      .from('games')
      .update(data)
      .eq('id', editing.id);

    if (error) { 
      alert(error.message); 
      return; 
    }
    setEditing(null);
    fetchProducts();
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Delete this game? This cannot be undone.')) return;

    const { error } = await supabase.from('games').delete().eq('id', id);
    if (error) { 
      alert(error.message); 
      return; 
    }
    fetchProducts();
  }

  if (loading) return <p>Loading games...</p>;
  if (error) return <p className="error">Failed to load: {error}</p>;

  if (showForm || editing) {
    return (
      <ProductForm
        product={editing}
        onSave={editing ? handleEdit : handleAdd}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ flex: 1 }}>Games</h1>
        {user && (
          <button className="primary" onClick={() => setShowForm(true)}>
            + Add New
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>
          No games yet. {user ? 'Click “Add New” to create one.' : 'Sign in to add the first one.'}
        </p>
      ) : (
        products.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.title} ({p.release_year})</h3>
            <p><strong>Platform:</strong> {p.platform}</p>
            <p><strong>Genre:</strong> {p.genre}</p>
            <p><strong>Rating:</strong> {p.rating}/10</p>

            {user && (
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button onClick={() => setEditing(p)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(p.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}