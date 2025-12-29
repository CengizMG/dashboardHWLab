function StudentControls({
  filter,
  setFilter,
  search,
  setSearch,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="controls">
      <div className="filters">
        {["all", "pass", "fail"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="btn sort-btn"
        onClick={() =>
          setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))
        }
      >
        Sort: {sortOrder === "desc" ? "High → Low" : "Low → High"}
      </button>
    </div>
  );
}

export default StudentControls;
