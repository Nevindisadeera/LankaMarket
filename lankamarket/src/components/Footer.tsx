import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="bg-[#333333] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "#0052A5" }}
              >
                <span className="text-white font-bold text-xl">LM</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">LankaMarket</h3>
                <p className="text-sm text-[#FFC72C]">ලංකා මාකට්</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Sri Lanka's trusted online marketplace connecting local buyers and
              sellers.
            </p>
            <div className="flex space-x-3">
              <button
                className="p-2 bg-[#0052A5] hover:bg-[#003d7a] rounded-lg transition-colors"
                title="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                className="p-2 bg-[#0052A5] hover:bg-[#003d7a] rounded-lg transition-colors"
                title="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                className="p-2 bg-[#0052A5] hover:bg-[#003d7a] rounded-lg transition-colors"
                title="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Become a Seller
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Featured Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Policies</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Return Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-[#FFC72C] transition-colors text-sm"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 mb-4">
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[#FFC72C]" />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-[#FFC72C]" />
                <span>info@lankamarket.lk</span>
              </li>
              <li className="flex items-start space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[#FFC72C] mt-0.5" />
                <span>123 Main Street, Colombo 03, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="w-full md:w-auto">
              <h4 className="font-semibold text-sm mb-3">
                Subscribe to our Newsletter
              </h4>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex space-x-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0052A5]"
                  required
                />
                <button
                  type="submit"
                  title="Subscribe to newsletter"
                  className="px-4 py-2 bg-gradient-to-r from-[#0052A5] to-[#007A33] rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Subscribe</span>
                </button>
              </form>
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2024 LankaMarket. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Made with ❤️ in Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
