import { Search, User, ShoppingCart, Menu } from "lucide-react";
import { useState } from "react";
import "./components.css";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu className="w-6 h-6 header-menu-icon" />
              <span className="sr-only">Open mobile menu</span>{" "}
              {/* Use sr-only for visually hidden but accessible text */}
            </button>

            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center header-logo-bg">
                <span className="text-white font-bold text-xl">LM</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold header-title">
                  LankaMarket
                </h1>
                <p className="text-xs header-subtitle">
                  ලංකා මාකට්
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-4 sm:mx-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products... / නිෂ්පාදන සොයන්න..."
                className="w-full px-4 py-2 pl-10 pr-4 rounded-lg border-2 border-gray-200 focus:border-[#0052A5] focus:outline-none transition-colors"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="My Account"
            >
              <User className="w-5 h-5 header-user-icon" />
              <span className="text-sm font-medium header-user-text">
                Account
              </span>
            </button>

            <button
              className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="View shopping cart"
            >
              <ShoppingCart className="w-6 h-6 header-user-icon" />
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold text-white flex items-center justify-center header-cart-badge">
                3
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
