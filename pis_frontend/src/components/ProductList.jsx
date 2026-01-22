import api from "../services/api";
import ReadMore from "./ReadMore";
import "./Filters.css";
import { FiTrash2 } from "react-icons/fi";
import React,{useState} from "react";

export default function ProductList({ products, reload }) {
  const [showModal, setShowModal] = useState(false);
const [deleteId, setDeleteId] = useState(null);
const [deleteStatus, setDeleteStatus] = useState(""); 

  if (!products.length)
    return <p className="center"> No products found </p>;

  const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };
  
  const closeModal = () => {
    setShowModal(false);
    setDeleteId(null);
  };
  
  const confirmDelete = async () => {
    try {
      await api.delete(`/products/${deleteId}`);
      setDeleteStatus("success");
  
      setTimeout(() => {
        closeModal();
        setDeleteStatus("");
        reload();
      }, 1500);
    } catch (err) {
      setDeleteStatus("error");
    }
  };
  
  

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Categories</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>
                {p.categories.map((c) => (
                  <span key={c._id} className="category-tag" data-cat={c.name}>
                    {c.name}
                  </span>
                ))}
              </td>

              <td className="description-td">
                <ReadMore text={p.description} limit={20} />
              </td>

              <button
  className="delete-btn"
  onClick={() => openDeleteModal(p._id)}
>
  <FiTrash2 />
</button>

            </tr>
          ))}
        </tbody>
      </table>


      {showModal && (
  <div className="modal-overlay">
    <div className="modal-box">

      {deleteStatus === "" && (
        <>
          <h3>Delete Product</h3>
          <p>Are you sure you want to delete this product?</p>

          <div className="modal-actions">
            <button className="btn-cancel" onClick={closeModal}>
              Cancel
            </button>
            <button className="btn-delete" onClick={confirmDelete}>
              Yes, Delete
            </button>
          </div>
        </>
      )}

      {deleteStatus === "success" && (
        <div className="success-msg">
          ✅ Product deleted successfully
        </div>
      )}

      {deleteStatus === "error" && (
        <div className="error-msg">
          ❌ Failed to delete product
        </div>
      )}

    </div>
  </div>
)}


    </>
  );
}
