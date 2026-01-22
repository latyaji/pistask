import { useEffect, useState } from "react";
import api from "../services/api";

export default function ProductForm({ onSuccess }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    quantity: "",
    categories: [],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data));

    console.log("data----", categories);
  }, []);

  useEffect(() => {
    console.log("Categories:", categories);
    console.log("Form selected categories:", form.categories);
  }, [categories, form.categories]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true); 
    if (!form.name.trim()) {
      setError("Product name is required");
      return;
    }

    if (!form.quantity || form.quantity <= 0) {
      setError("Quantity must be a positive number");
      return;
    }

    if (!form.categories || form.categories.length === 0) {
      setError("Select at least one category");
      return;
    }

    try {
      await api.post("/products", form);
      setForm({ name: "", description: "", quantity: "", categories: [] });
      onSuccess();
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError(err.message || "Something went wrong");
      }
    }finally {
      setLoading(false);   
    }
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="number"
        value={form.quantity}
        placeholder="Quantity"
        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
      />

      <select
        name="categories"
        defaultValue="categories"
        value={form.categories}
        onChange={(e) =>
          setForm({
            ...form,
            categories: Array.from(
              e.target.selectedOptions,
              (option) => option.value
            ),
          })
        }
      >
        <option value="" disabled>
          -- Select Categories --
        </option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>

      {error && <p className="error">{error}</p>}
      <button>Add Product</button>
    </form>
  );
}
