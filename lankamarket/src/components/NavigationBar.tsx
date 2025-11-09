import { ChevronDown, Zap, TrendingUp, Store } from "lucide-react";
import { useState } from "react";

const categories = [
  { id: "1", nameEn: "Electronics", nameSi: "ඉලෙක්ට්‍රොනික" },
  { id: "2", nameEn: "Fashion", nameSi: "ඇඳුම්" },
  { id: "3", nameEn: "Home & Garden", nameSi: "ගෘහ උපකරණ" },
  { id: "4", nameEn: "Sports", nameSi: "ක්‍රීඩා" },
  { id: "5", nameEn: "Books", nameSi: "පොත්" },
  { id: "6", nameEn: "Toys", nameSi: "සෙල්ලම් බඩු" },
  { id: "7", nameEn: "Vehicles", nameSi: "වාහන" },
  { id: "8", nameEn: "Food & Beverages", nameSi: "ආහාර" },
];

export default function NavigationBar() {
  const [showCategories, setShowCategories] = useState(false);

  return (
    <nav className="bg-[#0052A5] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <button
                title="Browse product categories"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-[#003d7a] transition-colors"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
              >
                <span className="font-medium">Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showCategories && (
                <div
                  className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl overflow-hidden z-50"
                  onMouseEnter={() => setShowCategories(true)}
                  onMouseLeave={() => setShowCategories(false)}
                >
                  {categories.map((category) => (
                    <button
                      // While the button has text, adding a title can be helpful for consistency
                      // or if the text is truncated in some contexts.
                      // However, for clear text buttons, it's often redundant.
                      // For this specific case, the text is clear, so I'll omit a redundant title.
                      key={category.id}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                    >
                      <div className="font-medium text-gray-800">
                        {category.nameEn}
                      </div>
                      <div className="text-sm text-gray-500">
                        {category.nameSi}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-[#003d7a] transition-colors"
              title="View top deals"
            >
              <Zap className="w-4 h-4 text-[#FFC72C]" />
              <span className="font-medium">Top Deals</span>
            </button>

            <button
              className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-[#003d7a] transition-colors"
              title="View new arrivals"
            >
              <TrendingUp className="w-4 h-4 text-[#FFC72C]" />
              <span className="font-medium">New Arrivals</span>
            </button>

            <button
              className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-[#003d7a] transition-colors"
              title="Find local sellers"
            >
              <Store className="w-4 h-4 text-[#FFC72C]" />
              <span className="font-medium">Local Sellers</span>
            </button>
          </div>

          <div className="hidden sm:block">
            <span className="text-sm font-medium">
              🇱🇰 Sri Lankan Marketplace
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
