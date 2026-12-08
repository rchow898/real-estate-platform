import { useCallback, useEffect, useState } from 'react';
import PropertyCard, { type Property as CardProperty } from './components/PropertyCard';

interface ApiProperty {
  id: string | number;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: string;
  imageUrl?: string;
  image_url?: string;
  imageAlt?: string;
  image_alt?: string;
  address:
    | string
    | {
        street: string;
        city: string;
        state: string;
        zipCode: string;
      };
}

function mapToCardProperty(p: ApiProperty): CardProperty {
  const formattedAddress =
    typeof p.address === 'string'
      ? p.address
      : `${p.address.street}, ${p.address.city}, ${p.address.state} ${p.address.zipCode}`;

  return {
    id: String(p.id),
    title: p.title,
    price: p.price,
    address: formattedAddress,
    beds: p.bedrooms,
    baths: p.bathrooms,
    sqft: p.squareFeet,
    imageUrl: p.imageUrl ?? p.image_url ?? '',
    imageAlt: p.imageAlt ?? p.image_alt ?? `Exterior view of ${p.title}`,
  };
}

export default function App() {
  const [properties, setProperties] = useState<CardProperty[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const fetchProperties = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
      const res = await fetch(`${apiUrl}/properties`);

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      const data: ApiProperty[] = await res.json();
      setProperties(data.map(mapToCardProperty));
    } catch {
      setError('Unable to load property listings right now. Our database may be temporarily offline.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleToggleFavorite = (propertyId: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(propertyId)) {
        next.delete(propertyId);
      } else {
        next.add(propertyId);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Featured Real Estate
          </h1>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-8">
        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="my-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-900"
          >
            <h3 className="font-bold">Service Temporarily Unavailable</h3>
            <p className="mt-1 text-sm">{error}</p>
            <button
              type="button"
              onClick={fetchProperties}
              className="mt-3 rounded-md bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none"
            >
              Retry Connection
            </button>
          </div>
        )}

        {isLoading && !error && (
          <p role="status" className="py-12 text-center text-slate-600">
            Loading property listings...
          </p>
        )}

        {!isLoading && !error && properties.length === 0 && (
          <p className="py-12 text-center text-slate-600">No properties loaded yet.</p>
        )}

        {!isLoading && !error && properties.length > 0 && (
          <section aria-label="Property listings" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favoriteIds.has(property.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}