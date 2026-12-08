import { useEffect, useState } from 'react';

export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  imageAlt: string;
}

interface PropertyCardProps {
  property: Property;
  isFavorite?: boolean;
  onToggleFavorite?: (propertyId: string) => void;
}

const FALLBACK_IMAGE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%23e2e8f0' width='800' height='450'/%3E%3Ctext fill='%23475569' font-family='sans-serif' font-size='24' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EProperty Photo Unavailable%3C/text%3E%3C/svg%3E";

export function PropertyCard({
  property,
  isFavorite = false,
  onToggleFavorite,
}: PropertyCardProps) {
  const [imgSrc, setImgSrc] = useState<string>(property.imageUrl);
  const [favorited, setFavorited] = useState<boolean>(isFavorite);

  // Keep local state synced if parent props update
  useEffect(() => {
    setImgSrc(property.imageUrl);
  }, [property.imageUrl]);

  useEffect(() => {
    setFavorited(isFavorite);
  }, [isFavorite]);

  const handleFavoriteClick = () => {
    const nextState = !favorited;
    setFavorited(nextState);
    onToggleFavorite?.(property.id);
  };

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      {/* Locked 16:9 container prevents grid shift when an image fails */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-200">
        <img
          src={imgSrc}
          alt={property.imageAlt}
          onError={() => {
            if (imgSrc !== FALLBACK_IMAGE_SVG) {
              setImgSrc(FALLBACK_IMAGE_SVG);
            }
          }}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        <button
          type="button"
          aria-pressed={favorited}
          aria-label={`Save ${property.address} to favorites`}
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-slate-700 shadow-sm backdrop-blur-sm transition hover:bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`h-5 w-5 ${
              favorited ? 'fill-red-600 text-red-600' : 'fill-none stroke-current stroke-2'
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-2xl font-bold text-slate-900">{formattedPrice}</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-800">{property.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{property.address}</p>
        </div>

        <ul
          aria-label="Property specifications"
          className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3 text-sm font-medium text-slate-700"
        >
          <li>{property.beds} beds</li>
          <li aria-hidden="true">•</li>
          <li>{property.baths} baths</li>
          <li aria-hidden="true">•</li>
          <li>{property.sqft.toLocaleString()} sqft</li>
        </ul>
      </div>
    </article>
  );
}

export default PropertyCard;