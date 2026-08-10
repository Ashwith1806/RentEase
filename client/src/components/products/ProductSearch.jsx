import { Search } from "lucide-react";

function ProductSearch({ search, setSearch }) {
  return (
    <div className="relative w-full md:w-96">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        placeholder="Search furniture, electronics..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:border-emerald-500 outline-none transition"
      />
    </div>
  );
}

export default ProductSearch;