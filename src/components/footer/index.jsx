import styles from "./styles.module.css";

import fb from "../../assets/svg/fb.svg";
import tvit from "../../assets/svg/tvit.svg";
import inst from "../../assets/svg/inst.svg";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.contactsBox}>
        <h3>Контакты</h3>
        <div className={styles.contactsInfo}>
          <p>8 800 000 00 00</p>
          <p>emailexample@email.com</p>
        </div>
        <div className={styles.privates}>
          2024 Сникер-магазин. Все права защищены
        </div>
      </div>
      <div className={styles.footerRight}>
        <div className={styles.icons}>
          <a href="#">
            <img src={fb} alt="FacebookLogo" />
          </a>
          <a href="#">
            <img src={tvit} alt="TwitterLogo" />
          </a>
          <a href="#">
            <img src={inst} alt="InstagramLogo" />
          </a>
        </div>

        <form
          className={styles.subscribeForm}
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <input
            className={styles.inputStyles}
            type="email"
            id="subscribeEmail"
            name="email"
            placeholder="Введите свой email"
            required
          />
        </form>
      </div>
    </footer>
  );
}

export default Footer;
