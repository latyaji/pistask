import { useEffect, useState } from "react";
import api from "../services/api";
import "./Filters.css";
import { FiFilter } from "react-icons/fi";

export default function SearchFilter({ onApply }) {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  const [typingTimeout, setTypingTimeout] = useState(null);

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data));
  }, []);

  const applyFilters = (searchValue = search) => {
    onApply({
      search: searchValue,
      categories: selected,
    });
    setShowFilter(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (typingTimeout) clearTimeout(typingTimeout);

    const timeout = setTimeout(() => {
      applyFilters(value);
    }, 300);

    setTypingTimeout(timeout);
  };

  const handleCheckboxChange = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  return (
    <div className="search-filter-container">
      <input
        type="text"
        placeholder="Search products by name..."
        value={search}
        onChange={handleSearchChange}
      />

      <div
        className="filter-icon-wrapper"
        onClick={() => setShowFilter(!showFilter)}
      >
        <div className="vertical-line"></div>
        <FiFilter size={20} />
      </div>

      {showFilter && (
        <div className="filter-popup">
          <h4>Select Categories</h4>
          <div className="checkbox-list">
            {categories.map((c) => (
              <label key={c._id} className="checkbox-item">
                <input
                  type="checkbox"
                  value={c._id}
                  checked={selected.includes(c._id)}
                  onChange={() => handleCheckboxChange(c._id)}
                />
                {c.name}
              </label>
            ))}
          </div>
          <button onClick={() => applyFilters()}>Apply Filters</button>
        </div>
      )}
    </div>
  );
}
