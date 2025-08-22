import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const BASE_URL = "https://664623b951e227f23aadf146.mockapi.io";

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    async function fetchCartItems() {
      try {
        const response = await axios.get(`${BASE_URL}/cartData`);
        console.log("API response:", response.data);
        setCartItems(response.data);
      } catch (error) {
        console.error("Ошибка загрузки корзины:", error);
      }
    }
    fetchCartItems();
  }, []);

  const addToCart = async (product) => {
    try {
      const response = await axios.post(`${BASE_URL}/cartData`, product);
      setCartItems((prev) => [...prev, response.data]);
    } catch (error) {
      console.log("Ошибка добавления в Корзину", error);
    }
  };

  const deleteFromCart = async (productId) => {
    try {
      await axios.delete(`${BASE_URL}/cartData/${productId}`);
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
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
