// import styles from "./styles.module.css";
// import { useCart } from "../../context/cartContext";
// import CartCard from "../../components/cartCard";

// function Cart() {
//   const { cartItems } = useCart();

//   const totalPrice = cartItems.reduce(
//     (total, item) => total + parseFloat(item.price),
//     0
//   );

//   return (
//     <div className={styles.cart}>
//       <h1>Корзина</h1>
//       <hr className={styles.mainLinea} />
//       {cartItems.length === 0 ? (
//         <p className={styles.emptyCart}>Your cart is empty.</p>
//       ) : (
//         <div className={styles.cartDisplay}>
//           <div className={styles.cartContainer}>
//             {cartItems.map((item) => (
//               <CartCard key={item.id} product={item} />
//             ))}
//           </div>
//           <div className={styles.scoreContainer}>
//             <h3 className={styles.scoreTitle}>Итого</h3>
//             <ul className={styles.scoreList}>
//               {cartItems.map((item) => (
//                 <li className={styles.scoreElement} key={item.id}>
//                   {item.name}
//                 </li>
//               ))}
//             </ul>
//             <hr className={styles.line} />
//             <p className={styles.scorePrice}>Цена:</p>
//             <p className={styles.totalPrice}>{totalPrice.toFixed(2)}</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cart;

import styles from "./styles.module.css";
import { useCart } from "../../context/cartContext";
import CartCard from "../../components/cartCard";
import { Link } from "react-router-dom";

function Cart() {
  const { cartItems } = useCart();

  const totalPrice = (cartItems || []).reduce(
    (total, item) => total + parseFloat(item.price) * (item.quantity || 1),
    0
  );

  return (
    <div className={styles.cart}>
      <h1>Корзина</h1>
      <hr className={styles.mainLinea} />

      {!cartItems || cartItems.length === 0 ? (
        <div className={styles.emptyCart}>
          <p className={styles.emptyCartP}>Ваша корзина пуста.</p>
          <Link to="/" className={styles.toProductsButton}>
            Перейти к товарам
          </Link>
        </div>
      ) : (
        <div className={styles.cartDisplay}>
          <div className={styles.cartContainer}>
            {cartItems.map((item) => (
              <CartCard key={item.id} product={item} />
            ))}
          </div>
          <div className={styles.scoreContainer}>
            <h3 className={styles.scoreTitle}>Итого</h3>
            <ul className={styles.scoreList}>
              {cartItems.map((item) => (
                <li className={styles.scoreElement} key={item.id}>
                  {item.name} x {item.quantity || 1} — {item.price} ₽
                </li>
              ))}
            </ul>
            <hr className={styles.line} />
            <p className={styles.scorePrice}>Цена:</p>
            <p className={styles.totalPrice}>{totalPrice.toFixed(2)} ₽</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
