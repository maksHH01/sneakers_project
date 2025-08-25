import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const BASE_URL = "https://68808f32f1dcae717b62804e.mockapi.io";

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  async function fetchCartItems() {
    try {
      const response = await axios.get(`${BASE_URL}/cartData`);
      setCartItems(response.data);
    } catch (error) {
      console.error("Ошибка загрузки корзины:", error);
    }
  }

  useEffect(() => {
    fetchCartItems();
  }, []);

  const addToCart = async (product) => {
    try {
      await axios.post(`${BASE_URL}/cartData`, product);
      await fetchCartItems();
    } catch (error) {
      console.log("Ошибка добавления в Корзину", error);
    }
  };

  const deleteFromCart = async (productId) => {
    try {
      await axios.delete(`${BASE_URL}/cartData/${productId}`);
      await fetchCartItems();
    } catch (error) {
      console.log("Ошибка при удалении товара из Корзины", error);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, deleteFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export default CartProvider;
