import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/product-eligibility/";

function ProductEligibility() {
    const [data, setData] = useState([]);
    const [form, setForm] = useState({ product_name: "", pcr: false, status: true, created_user: "" });
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState(""); // ✅ NEW
    const [error, setError] = useState("");     // ✅ NEW

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await axios.get(API_URL);
            setData(res.data);
        } catch (err) {
            setError("⚠️ Error fetching data!");
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ Simple validation
        if (!form.product_name.trim()) {
            setError("⚠️ Product name is required!");
            setMessage("");
            return;
        }

        try {
            if (editId) {
                await axios.put(`${API_URL}${editId}/`, form);
                setMessage("✅ Product updated successfully!");
            } else {
                await axios.post(API_URL, form);
                setMessage("✅ Product added successfully!");
            }
            setError("");
            setForm({ product_name: "", pcr: false, status: true, created_user: "" });
            setEditId(null);
            fetchData(); // refresh
        } catch (err) {
            setError("⚠️ Error saving data!");
            setMessage("");
        }
    };

    const handleEdit = (item) => {
        setForm(item);
        setEditId(item.id);
        setMessage("");
        setError("");
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`);
            setMessage("🗑️ Product deleted successfully!");
            setError("");
            fetchData();
        } catch (err) {
            setError("⚠️ Error deleting data!");
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Product Eligibility Manager</h2>

            {/* ✅ New messages section */}
            {message && <div className="alert alert-success text-center">{message}</div>}
            {error && <div className="alert alert-danger text-center">{error}</div>}

            <form onSubmit={handleSubmit} className="mb-4">
                <div className="row g-2">
                    <div className="col-md-3">
                        <input
                            type="text"
                            className="form-control"
                            name="product_name"
                            placeholder="Product Name"
                            value={form.product_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="col-md-2">
                        <label className="form-check-label me-2">PCR</label>
                        <input
                            type="checkbox"
                            className="form-check-input"
                            name="pcr"
                            checked={form.pcr}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-md-2">
                        <label className="form-check-label me-2">Status</label>
                        <input
                            type="checkbox"
                            className="form-check-input"
                            name="status"
                            checked={form.status}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-md-3">
                        <input
                            type="text"
                            className="form-control"
                            name="created_user"
                            placeholder="Created User"
                            value={form.created_user}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="col-md-2">
                        <button type="submit" className="btn btn-primary w-100">
                            {editId ? "Update" : "Add"}
                        </button>
                    </div>
                </div>
            </form>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>PCR</th>
                        <th>Status</th>
                        <th>Created User</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.product_name}</td>
                            <td>{item.pcr ? "Yes" : "No"}</td>
                            <td>{item.status ? "Active" : "Inactive"}</td>
                            <td>{item.created_user}</td>
                            <td>
                                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(item)}>
                                    Edit
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductEligibility;
