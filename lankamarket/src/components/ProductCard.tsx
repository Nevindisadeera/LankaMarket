import { Star, ShoppingCart, MapPin, StarHalf } from "lucide-react";
import type { Product } from "../types/product.ts";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={`full-${i}`}
          className="w-4 h-4 fill-[#FFC72C] text-[#FFC72C]"
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf
          key="half"
          className="w-4 h-4 fill-[#FFC72C] text-[#FFC72C]"
        />
      );
    }

    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute top-2 right-2">
            <span className="px-3 py-1 bg-[#FF6B6B] text-white text-xs font-bold rounded-full shadow-lg">
              -
              {Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100
              )}
              %
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center space-x-1 mb-2">
          <MapPin className="w-3 h-3 text-[#007A33]" />
          <span className="text-xs text-gray-500">{product.location}</span>
        </div>

        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-[#0052A5] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center space-x-1 mb-3">
          {renderStars(product.rating)}
          <span className="text-sm text-gray-500 ml-2">
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-2xl font-bold text-[#0052A5]">
              Rs {product.price.toLocaleString()}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-gray-400 line-through">
                Rs {product.originalPrice.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        <button
          className="w-full py-2.5 bg-gradient-to-r from-[#0052A5] to-[#007A33] text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          title={`Add ${product.name} to cart`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>

        <p className="text-xs text-gray-500 mt-2 text-center">
          Sold by:{" "}
          <span className="font-medium text-[#007A33]">{product.seller}</span>
        </p>
      </div>
    </div>
  );
}
