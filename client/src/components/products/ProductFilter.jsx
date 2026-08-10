const categories = [
  "All",
  "Furniture",
  "Electronics",
  "Appliances",
];

function ProductFilter({ category, setCategory }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-5 py-2 rounded-full transition ${
            category === item
              ? "bg-emerald-500 text-white"
              : "bg-slate-900 border border-slate-700 hover:border-emerald-500"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default ProductFilter;