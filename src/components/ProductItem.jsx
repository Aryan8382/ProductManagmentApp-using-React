import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteProduct, updateProduct } from "../redux/Action";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState(product.price);

  const handleDelete = () => {
    dispatch(deleteProduct(product.id));
  };

  const handleUpdate = () => {
    const updatedProduct = { ...product, price: newPrice };
    dispatch(updateProduct(updatedProduct));
    setIsEditing(false);
  };

  return (
    <div className="col-md-4">
      <div className="card">
        <img src={product.image} alt={product.title} />
        <div className="card-body">
          <h5>{product.title}</h5>

          {isEditing ? (
            <>
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="form-control mb-2"
              />
              <button onClick={handleUpdate} className="btn btn-success btn-sm me-2">
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="btn btn-secondary btn-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <p>${product.price}</p>
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-primary btn-sm me-2"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductItem;