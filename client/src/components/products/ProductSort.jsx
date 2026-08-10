function ProductSort({ sort, setSort }) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 outline-none focus:border-emerald-500"
    >
      <option value="default">
        Sort By
      </option>

      <option value="low">
        Price: Low to High
      </option>

      <option value="high">
        Price: High to Low
      </option>

      <option value="rating">
        Top Rated
      </option>

    </select>
  );
}

export default ProductSort;