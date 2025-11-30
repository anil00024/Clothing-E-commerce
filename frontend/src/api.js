const API_URL = "http://localhost:5001/api";

// Helper to get token
const getToken = () => localStorage.getItem("token");

// ----- AUTH -----
export const registerUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

export const loginUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

// ----- PRODUCTS -----
export const getProducts = async () => {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
};

export const getProductDetails = async (id) => {
  const res = await fetch(`${API_URL}/products/${id}`);
  return res.json();
};

// ----- CART -----
export const addToCart = async (productId) => {
  const token = getToken();
  const res = await fetch(`${API_URL}/cart/add/${productId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};

export const getCart = async () => {
  const token = getToken();
  const res = await fetch(`${API_URL}/cart`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};

export const removeFromCart = async (id) => {
  const token = getToken();
  const res = await fetch(`${API_URL}/cart/remove/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};

// ----- ORDERS -----
export const placeOrder = async (orderData) => {
  const token = getToken();
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });
  return res.json();
};

export const getOrderDetails = async (id) => {
  const token = getToken();
  const res = await fetch(`${API_URL}/orders/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};

export { API_URL };
