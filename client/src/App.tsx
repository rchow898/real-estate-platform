import { useEffect, useState } from 'react';

interface Property {
  id: number;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    fetch(`${apiUrl}/properties`)
      .then((res) => {
        if (!res.ok) throw new Error(`API error: ${res.status}`);
        return res.json();
      })
      .then(setProperties)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Real Estate Platform</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {properties.length === 0 && !error ? (
        <p>No properties loaded yet.</p>
      ) : (
        <ul>
          {properties.map((p) => (
            <li key={p.id}>
              <strong>{p.title}</strong> — ${p.price.toLocaleString()} ({p.bedrooms} bd / {p.bathrooms} ba)
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}