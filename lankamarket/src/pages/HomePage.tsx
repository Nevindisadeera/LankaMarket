import { useState } from "react";
import { Filter } from "lucide-react";
import Header from "../components/Header";
import NavigationBar from "../components/NavigationBar";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import SidebarFilter from "../components/SidebarFilter";
import Footer from "../components/Footer";
import type { Product, FilterOptions } from "../types/product";

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Samsung Galaxy S23 Ultra 256GB",
    price: 299990,
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.8,
    reviews: 342,
    category: "Electronics",
    location: "Colombo",
    seller: "Tech Hub LK",
  },
  {
    id: "2",
    name: "Traditional Batik Dress - Handmade",
    price: 4500,
    image:
      "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.9,
    reviews: 128,
    category: "Fashion",
    location: "Kandy",
    seller: "Lanka Textiles",
  },
  {
    id: "3",
    name: "Ceylon Tea Gift Set - Premium Quality",
    price: 2800,
    image:
      "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 5.0,
    reviews: 256,
    category: "Food & Beverages",
    location: "Nuwara Eliya",
    seller: "Ceylon Tea Co",
  },
  {
    id: "4",
    name: "Wooden Elephant Carving - Handcrafted",
    price: 8500,
    image:
      "https://images.pexels.com/photos/1619654/pexels-photo-1619654.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.7,
    reviews: 89,
    category: "Home & Garden",
    location: "Galle",
    seller: "Artisan Crafts",
  },
  {
    id: "5",
    name: "Cricket Kit - Professional Grade",
    price: 45000,
    image:
      "https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.6,
    reviews: 167,
    category: "Sports",
    location: "Colombo",
    seller: "Sports Zone",
  },
  {
    id: "6",
    name: "Sony Wireless Headphones WH-1000XM5",
    price: 89990,
    image:
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.9,
    reviews: 423,
    category: "Electronics",
    location: "Colombo",
    seller: "Audio World",
  },
  {
    id: "7",
    name: "Handloom Cotton Saree",
    price: 6500,
    image:
      "https://images.pexels.com/photos/3755021/pexels-photo-3755021.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.8,
    reviews: 94,
    category: "Fashion",
    location: "Jaffna",
    seller: "Heritage Weaves",
  },
  {
    id: "8",
    name: "Rattan Garden Furniture Set",
    price: 125000,
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.5,
    reviews: 72,
    category: "Home & Garden",
    location: "Negombo",
    seller: "Furniture Gallery",
  },
];

function HomePage() {
  const [filters, setFilters] = useState<FilterOptions>({
    minPrice: 0,
    maxPrice: 1000000,
    categories: [],
    minRating: 0,
    locations: [],
  });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredProducts = mockProducts.filter((product) => {
    const matchesPrice =
      product.price >= filters.minPrice && product.price <= filters.maxPrice;
    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(product.category);
    const matchesRating = product.rating >= filters.minRating;
    const matchesLocation =
      filters.locations.length === 0 ||
      filters.locations.includes(product.location);

    return matchesPrice && matchesCategory && matchesRating && matchesLocation;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F5F5" }}>
      <Header />
      <NavigationBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <HeroBanner />
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#333333]">
              Featured Products
            </h2>
            <p className="text-gray-600">විශේෂාංග නිෂ්පාදන</p>
          </div>

          <button
            title="Open filters"
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-[#0052A5] text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex gap-6">
          <SidebarFilter
            filters={filters}
            onFilterChange={setFilters}
            isMobileOpen={isMobileFilterOpen}
            onClose={() => setIsMobileFilterOpen(false)}
          />

          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {filteredProducts.length} of {mockProducts.length}{" "}
                products
              </p>
              <select title="Sort products" className="px-4 py-2 border border-gray-300 rounded-lg focus:border-[#0052A5] focus:outline-none">
                <option>Most Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Rating: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600 mb-2">No products found</p>
                <p className="text-gray-500">Try adjusting your filters</p>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="sr-only">Previous page</span>
                  <span aria-hidden="true">Previous</span>
                </button>
                <button
                  className="px-4 py-2 bg-[#0052A5] text-white rounded-lg"
                  title="Go to page 1"
                >
                  1
                </button>
                <button
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Go to page 2"
                >
                  2
                </button>
                <button
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Go to page 3"
                >
                  3
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="sr-only">Next page</span>
                  <span aria-hidden="true">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
