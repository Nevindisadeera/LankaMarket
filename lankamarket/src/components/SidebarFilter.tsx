import { useState } from "react";
import { Star, X } from "lucide-react";
import type { FilterOptions } from "../types/product";

interface SidebarFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  isMobileOpen: boolean;
  onClose: () => void;
}

const categories = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Sports",
  "Books",
  "Toys",
  "Vehicles",
  "Food & Beverages",
];

const locations = [
  "Colombo",
  "Kandy",
  "Galle",
  "Jaffna",
  "Negombo",
  "Anuradhapura",
  "Trincomalee",
  "Batticaloa",
];

export default function SidebarFilter({
  filters,
  onFilterChange,
  isMobileOpen,
  onClose,
}: SidebarFilterProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleCategoryToggle = (category: string) => {
    const newCategories = localFilters.categories.includes(category)
      ? localFilters.categories.filter((c: string) => c !== category)
      : [...localFilters.categories, category];

    const newFilters = { ...localFilters, categories: newCategories };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleLocationToggle = (location: string) => {
    const newLocations = localFilters.locations.includes(location)
      ? localFilters.locations.filter((l: string) => l !== location)
      : [...localFilters.locations, location];

    const newFilters = { ...localFilters, locations: newLocations };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (type: "min" | "max", value: number) => {
    const newFilters = {
      ...localFilters,
      [type === "min" ? "minPrice" : "maxPrice"]: value,
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (rating: number) => {
    const newFilters = { ...localFilters, minRating: rating };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const sidebarContent = (
    <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#333333]">Filters</h2>
        <button
          title="Close filters"
          onClick={onClose}
          className="lg:hidden p-1 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Min Price (Rs)
            </label>
            <input
              type="number"
              value={localFilters.minPrice}
              onChange={(e) => handlePriceChange("min", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#0052A5] focus:outline-none"
              placeholder="0"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Max Price (Rs)
            </label>
            <input
              type="number"
              value={localFilters.maxPrice}
              onChange={(e) => handlePriceChange("max", Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-[#0052A5] focus:outline-none"
              placeholder="100000"
            />
          </div>
        </div>
      </div>

      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                checked={localFilters.categories.includes(category)}
                onChange={() => handleCategoryToggle(category)}
                className="w-4 h-4 text-[#0052A5] rounded focus:ring-[#0052A5]"
              />
              <span className="text-sm text-gray-700">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-3">Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingChange(rating)}
              title={`Filter by ${rating} stars and up`}
              className={`flex items-center space-x-2 w-full p-2 rounded-lg transition-colors ${
                localFilters.minRating === rating
                  ? "bg-[#0052A5] text-white"
                  : "hover:bg-gray-50"
              }`}
            >
              <div className="flex">
                {Array.from({ length: rating }, (_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      localFilters.minRating === rating
                        ? "fill-white text-white"
                        : "fill-[#FFC72C] text-[#FFC72C]"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm">& up</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold text-gray-800 mb-3">Location</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {locations.map((location) => (
            <label
              key={location}
              className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                checked={localFilters.locations.includes(location)}
                onChange={() => handleLocationToggle(location)}
                className="w-4 h-4 text-[#0052A5] rounded focus:ring-[#0052A5]"
              />
              <span className="text-sm text-gray-700">{location}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  if (isMobileOpen) {
    return (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <div className="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
          {sidebarContent}
        </div>
      </div>
    );
  }

  return <aside className="hidden lg:block w-72">{sidebarContent}</aside>;
}
