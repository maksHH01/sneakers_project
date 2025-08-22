import { useCart } from "../../context/cartContext";
import styles from "./styles.module.css";
import { useState } from "react";

function ProductCard({ product, showNotification }) {
  const { name, image, price } = product;
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    showNotification("Товар добавлен в корзину!");
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.sneakerImg} />
      </div>
      <h2 className={styles.title}>{name}</h2>
      <div className={styles.orderInfo}>
        <div className={styles.priceInfo}>
          <p className={styles.priceTitle}>Цена:</p>
          <p className={styles.price}>{price} €</p>
        </div>
        <button className={styles.button} onClick={handleAddToCart}>
          +
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
