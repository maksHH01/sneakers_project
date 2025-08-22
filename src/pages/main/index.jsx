import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import { BASE_URL } from "../../context/cartContext";
import axios from "axios";
import newsBanner from "../../assets/images/Banner.png";
import ProductCard from "../../components/productCard";
import Toast from "../../components/Toast/index.jsx";

function Main() {
  const [products, setProducts] = useState([]);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const showNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1500);
  };

  async function fetchProducts() {
    try {
      const response = await axios.get(`${BASE_URL}/productData`);
      setProducts(response.data);
    } catch (error) {
      console.error("Error occured when fetching products: ", error);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main>
      <div>
        <img
          className={styles.newsBannerImg}
          src={newsBanner}
          alt="newsbanner"
        />
      </div>
      <div className={styles.cardsContainer}>
        <h1>Товары</h1>
        <hr className={styles.line} />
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
      </div>
      <Toast message={toastMessage} show={showToast} />
    </main>
  );
}

export default Main;
