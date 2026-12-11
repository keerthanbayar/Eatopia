// frontend/src/pages/admin/Products.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../style/Products.css";

const ProductPage = () => {
    // State for the new product form data
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        image: null,
        category: "breakfast",
        specialCategory: "", // This will determine if the dish is special
    });

    // State for the list of all products
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch products when component mounts
    useEffect(() => {
        fetchProducts();
    }, []);

    // Function to fetch all products from the backend API
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get("http://localhost:5000/api/dishes");
            setProducts(data);
        } catch (err) {
            toast.error("Failed to fetch products. Please try again later.");
            console.error("Fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    // Handle changes for all form inputs
    const handleChange = (e) => {
        const { name, value, files } = e.target; // Removed 'type', 'checked' as they aren't directly used here

        if (name === "image") {
            const file = files[0];
            // Basic client-side image size validation (5MB limit)
            if (file && file.size > 5 * 1024 * 1024) {
                toast.error("Image size must be under 5MB");
                setFormData((prev) => ({ ...prev, image: null }));
                return;
            }
            setFormData((prev) => ({ ...prev, image: file }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!formData.name || !formData.price) {
            toast.error("Name and price are required fields.");
            setIsSubmitting(false);
            return;
        }

        const dataToSend = new FormData();

        // Append all form data
        dataToSend.append("name", formData.name);
        dataToSend.append("price", formData.price);
        dataToSend.append("description", formData.description || "");

        // Set the proper category
        dataToSend.append("category", formData.category);

        // Handle special flag correctly
        if (formData.specialCategory) {
            // Append a 'special' field to FormData if specialCategory is set
            // You might need a 'special' boolean in your Dish model
            dataToSend.append("special", "true");
            dataToSend.append("specialCategory", formData.specialCategory); // Send the label too
        } else {
            dataToSend.append("special", "false"); // Explicitly send false if not special
        }


        if (formData.image) {
            dataToSend.append("image", formData.image);
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/dishes",
                dataToSend,
                token
                    ? { headers: { Authorization: `Bearer ${token}` } }
                    : undefined
            );

            if (response.data) {
                toast.success("Product added successfully!");

                // Refresh products list to show the new product
                fetchProducts();

                // Reset form
                setFormData({
                    name: "",
                    price: "",
                    description: "",
                    image: null,
                    category: "breakfast",
                    specialCategory: ""
                });
            }
        } catch (err) {
            if (err.response) {
                const errorMsg = err.response.data?.error || err.response.data?.message || "Server error occurred";
                toast.error(errorMsg);
                // --- DEBUGGING: More detailed error info from backend ---
                console.error("DEBUG FRONTEND AXIOS ERROR: Server responded with status:", err.response.status);
                console.error("DEBUG FRONTEND AXIOS ERROR: Server response data:", err.response.data);
                // --- END DEBUGGING ---
            } else if (err.request) {
                toast.error("No response from server. Please check your connection.");
                console.error("DEBUG FRONTEND AXIOS ERROR: No response received:", err.request);
            } else {
                toast.error("Failed to send request");
                console.error("DEBUG FRONTEND AXIOS ERROR: Request setup error:", err.message);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // Function to handle product deletion
    const handleDeleteProduct = async (productId) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            await axios.delete(`http://localhost:5000/api/dishes/${productId}`,
                token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
            );

            toast.success("Product deleted successfully!");

            // Refresh products list
            fetchProducts();
        } catch (err) {
            toast.error("Failed to delete product");
            console.error("DEBUG FRONTEND AXIOS DELETE ERROR:", err);
            if (err.response) {
                console.error("DEBUG FRONTEND AXIOS DELETE RESPONSE DATA:", err.response.data);
            }
        }
    };

    return (
        <div className="product-page-container">
            <h2>Product Management</h2>

            {/* Product Addition Form */}
            <form className="product-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Dish Name:</label>
                    <input
                        id="name"
                        name="name"
                        placeholder="e.g., Masala Dosa"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price (₹):</label>
                    <input
                        id="price"
                        name="price"
                        type="number"
                        placeholder="e.g., 120.00"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                        step="0.01"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description:</label>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="A brief description of the dish."
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category:</label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="breakfast">Breakfast</option>
                        <option value="lunch">Lunch</option>
                        <option value="dinner">Dinner</option>
                        <option value="special">Special</option>
                    </select>
                </div>

                {/* Toggle for Special Category */}
                <div className="form-group form-group-checkbox">
                    <label htmlFor="toggleSpecialCategory">Mark as Special Dish?</label>
                    <input
                        type="checkbox"
                        id="toggleSpecialCategory"
                        checked={!!formData.specialCategory}
                        onChange={(e) => {
                            setFormData((prev) => ({
                                ...prev,
                                specialCategory: e.target.checked ? "" : "", // Clear or set based on your preference
                                // If checked, you can set a default "Special", or leave it empty for input below
                            }));
                            // If checked, reset to an empty string to allow user to type, or a default
                            if (e.target.checked) {
                                setFormData((prev) => ({ ...prev, specialCategory: "Chef's Special" })); // Default value
                            } else {
                                setFormData((prev) => ({ ...prev, specialCategory: "" }));
                            }
                        }}
                    />
                </div>

                {/* Conditionally rendered input for Special Category text */}
                {formData.specialCategory && (
                    <div className="form-group">
                        <label htmlFor="specialCategory">Special Category Label:</label>
                        <input
                            id="specialCategory"
                            name="specialCategory"
                            placeholder="e.g., Chef's Recommendation, Seasonal"
                            value={formData.specialCategory}
                            onChange={handleChange}
                            required={!!formData.specialCategory}
                        />
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="image">Dish Image:</label>
                    <input
                        id="image"
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleChange}
                    />
                    {formData.image && <p className="file-info">Selected: {formData.image.name}</p>}
                </div>

                <button type="submit" disabled={isSubmitting} className="submit-button">
                    {isSubmitting ? "Adding Product..." : "Add Product"}
                </button>
            </form>

            <hr className="divider" />

            {/* Display Current Products in a Table */}
            <h3>Current Products in Database</h3>
            <div className="table-container">
                {loading ? (
                    <p className="loading-message">Loading products list...</p>
                ) : products.length === 0 ? (
                    <p className="no-products-message">No products found. Add some using the form above!</p>
                ) : (
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((prod) => (
                                <tr key={prod._id}>
                                    <td>
                                        {prod.image ? (
                                            <img
                                                src={`http://localhost:5000${prod.image}`}
                                                alt={prod.name}
                                                className="product-list-img"
                                                onError={(e) => (e.target.src = "/placeholder-image.jpg")}
                                            />
                                        ) : (
                                            <span className="no-image-text">No Image</span>
                                        )}
                                    </td>
                                    <td>{prod.name}</td>
                                    <td>{prod.category}</td>
                                    <td>₹{parseFloat(prod.price).toFixed(2)}</td>
                                    <td className="product-description-cell">{prod.description}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDeleteProduct(prod._id)}
                                            className="delete-btn"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ProductPage;