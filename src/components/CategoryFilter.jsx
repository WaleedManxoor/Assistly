import { categories } from "../data/categories";

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full font-medium transition
            ${
              selected === cat.id
                ? "bg-gradient-to-r from-black via-blue-950 to-blue-900 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
