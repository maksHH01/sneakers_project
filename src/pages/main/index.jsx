import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import { BASE_URL } from "../../context/cartContext";
import axios from "axios";
import newsBanner from "../../assets/images/Banner.png";
import ProductCard from "../../components/productCard";
import Toast from "../../components/Toast/index.jsx";
import News from "../../components/news/index.jsx";

function Main() {
  const [products, setProducts] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const showNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1500);
  };

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await axios.get(`${BASE_URL}/products`);
      console.log("Fetched products:", response.data);
      setProducts(response.data);
    } catch (error) {
      console.error("Error occured when fetching products: ", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main>
      <News img={newsBanner} />
      <div className={styles.cardsContainer}>
        <h1>Товары</h1>
        <hr className={styles.line} />

        {loading ? (
          <p className={styles.loadingText}>Загрузка товаров...</p>
        ) : (
          <div className={styles.cardsDisplay}>
            {products.map((product) => (
              <div key={product.id} className={styles.cardWrapper}>
                <ProductCard
                  product={product}
                  showNotification={showNotification}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      <Toast message={toastMessage} show={showToast} />
    </main>
  );
}

export default Main;
