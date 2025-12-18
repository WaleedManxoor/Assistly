import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ REQUIRED
import { services } from "../data/services";
import CategoryFilter from "../components/CategoryFilter";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter(
          (service) => service.category === selectedCategory
        );

  return (
    <div className="p-6">

      {/* Category Filter */}
      <CategoryFilter
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="border rounded-xl p-5 shadow hover:shadow-lg transition"
          >
            <h2 className="text-lg font-bold">{service.title}</h2>
            <p className="text-gray-600">{service.description}</p>
            <p className="font-semibold mt-2">${service.price}</p>

            {/* Gradient Button */}
            <Link
              to={`/service/${service.id}`}
              className="inline-block mt-4 px-5 py-2 
                bg-gradient-to-r from-black via-blue-950 to-blue-900
                text-white font-semibold rounded-lg
                hover:from-blue-900 hover:to-black
                hover:scale-105 hover:shadow-xl
                transition duration-300"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
