export default function SearchBar({ values = {} }) {
  return (
    <form action="/properties" className="grid gap-3 border-t-4 border-[#b9975b] bg-white p-5 text-slate-900 shadow-xl sm:grid-cols-3 lg:grid-cols-6">
      <input name="location" placeholder="Location" defaultValue={values.location} className="input w-full" />
      <select name="type" defaultValue={values.type || ""} className="select w-full">
        <option value="">Any type</option>
        {["Apartment", "House", "Studio", "Duplex"].map((t) => <option key={t}>{t}</option>)}
      </select>
      <input name="minPrice" type="number" min="0" placeholder="Min price" defaultValue={values.minPrice} className="input w-full" />
      <input name="maxPrice" type="number" min="0" placeholder="Max price" defaultValue={values.maxPrice} className="input w-full" />
      <select name="sort" defaultValue={values.sort || ""} className="select w-full">
        <option value="">Newest</option>
        <option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option>
      </select>
      <button className="btn btn-brass">Search</button>
    </form>
  );
}
