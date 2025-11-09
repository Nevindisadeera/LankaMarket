export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  location: string;
  seller: string;
}

export interface FilterOptions {
  minPrice: number;
  maxPrice: number;
  categories: string[];
  minRating: number;
  locations: string[];
}