import styles from "./styles.module.css";

function News({ img }) {
  return (
    <div className={styles.newsContainer}>
      <img className={styles.newsBannerImg} src={img} alt="newsbanner" />
    </div>
  );
}

export default News;
