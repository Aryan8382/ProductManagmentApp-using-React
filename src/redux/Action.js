export const fetchProducts = () => async (dispatch) => {
  const response = await fetch("http://localhost:5000/products");
  const data = await response.json();
  dispatch({ type: "FETCH_PRODUCTS", payload: data });
};

export const addProduct = (product) => async (dispatch) => {
  const response = await fetch("http://localhost:5000/products", {
    method: "POST",
    body: JSON.stringify(product),
    headers: { "Content-Type": "application/json" },
  });
  const data = await response.json();
  dispatch({ type: "ADD_PRODUCT", payload: data });
};

export const updateProduct = (product) => async (dispatch) => {
  const response = await fetch(`http://localhost:5000/products/${product.id}`, {
    method: "PUT",
    body: JSON.stringify(product),
    headers: { "Content-Type": "application/json" },
  });
  const data = await response.json();
  dispatch({ type: "UPDATE_PRODUCT", payload: data });
};

export const deleteProduct = (id) => async (dispatch) => {
  await fetch(`http://localhost:5000/products/${id}`, { method: "DELETE" });
  dispatch({ type: "DELETE_PRODUCT", payload: id });
};