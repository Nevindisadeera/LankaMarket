import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "Summer Sale",
    titleSi: "ග්‍රීෂ්ම විශේෂ",
    description: "Up to 50% off on selected items",
    descriptionSi: "තෝරාගත් භාණ්ඩ සඳහා 50% දක්වා වට්ටම්",
    bgColor: "linear-gradient(135deg, #0052A5 0%, #007A33 100%)",
    image:
      "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
  },
  {
    id: 2,
    title: "Local Products",
    titleSi: "දේශීය නිෂ්පාදන",
    description: "Support Sri Lankan sellers",
    descriptionSi: "ශ්‍රී ලාංකික විකුණුම්කරුවන්ට සහයෝගය දක්වන්න",
    bgColor: "linear-gradient(135deg, #007A33 0%, #FFC72C 100%)",
    image:
      "https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
  },
  {
    id: 3,
    title: "New Arrivals",
    titleSi: "අළුත් භාණ්ඩ",
    description: "Check out the latest products",
    descriptionSi: "නවතම නිෂ්පාදන බලන්න",
    bgColor: "linear-gradient(135deg, #FF6B6B 0%, #0052A5 100%)",
    image:
      "https://images.pexels.com/photos/5625120/pexels-photo-5625120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[400px] sm:h-[500px] overflow-hidden rounded-xl shadow-2xl">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: slide.bgColor }}
        >
          <div className="relative h-full flex items-center">
            <div className="absolute inset-0 opacity-20">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2 animate-fade-in">
                  {slide.title}
                </h2>
                <p className="text-2xl sm:text-3xl font-semibold text-[#FFC72C] mb-4 animate-fade-in">
                  {slide.titleSi}
                </p>
                <p className="text-xl text-white mb-2 animate-fade-in">
                  {slide.description}
                </p>
                <p className="text-lg text-gray-100 mb-6 animate-fade-in">
                  {slide.descriptionSi}
                </p>
                <button className="px-8 py-3 bg-white text-[#0052A5] font-bold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        title="Previous slide"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6 text-[#0052A5]" />
      </button>

      <button
        title="Next slide"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="w-6 h-6 text-[#0052A5]" />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50"
            }`}
            title={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
