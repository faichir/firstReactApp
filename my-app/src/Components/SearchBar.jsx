export default function SearchBar({ search, setSearch, category, setCategory }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Branding">Branding</option>
        <option value="Web App">Web App</option>
        <option value="E-commerce">E-commerce</option>
        <option value="Mobile">Mobile</option>
      </select>
      <button onClick={() => { setSearch(""); setCategory("All"); }}>Clear</button>
    </div>
  );
}