import styles from "./styles.module.css";
import snapLogo from "../../assets/svg/snap.svg";
import facebook from "../../assets/svg/face.svg";
import xIcon from "../../assets/svg/xicon.svg";

function Contacts() {
  const socials = [
    { id: 1, href: "#", img: snapLogo, alt: "SnapChat" },
    { id: 2, href: "#", img: facebook, alt: "Facebook" },
    { id: 3, href: "#", img: xIcon, alt: "X Icon" },
  ];

  const handleSumit = (e) => {
    e.preventDefault();
  };

  return (
    <section className={styles.contactsContainer}>
      <div>
        <h3 className={styles.contactsTitle}>Контакты</h3>
        <hr className={styles.mainLinea} />
      </div>
      <ul className={styles.list}>
        <li className={styles.listElement}>
          <a className={styles.link} href="#">
            8 800 000 00 00
          </a>
        </li>
        <li className={styles.listElement}>
          <a className={styles.link} href="#">
            emailexample@email.com
          </a>
        </li>
      </ul>
      <div className={styles.contactsDisplay}>
        <div className={styles.formContainer}>
          <form className={styles.form} onSubmit={handleSumit}>
            <div className={styles.inputs}>
              <input
                className={styles.inputStyle}
                type="email"
                placeholder="Ваш email"
              />
              <input
                className={styles.inputStyle}
                type="text"
                placeholder="Ваше имя"
              />
            </div>
            <textarea
              className={styles.textArea}
              placeholder="Введите сообщение"
            ></textarea>
            <button className={styles.button} type="submit">
              Отправить
            </button>
          </form>
        </div>
        <div className={styles.socialsBox}>
          <h3 className={styles.title}>Найдите нас:</h3>
          <ul className={styles.sicialsList}>
            {socials.map((item) => (
              <li key={item.id}>
                <a className={styles.linksStyles} href={item.href}>
                  <img src={item.img} alt={item.alt} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
