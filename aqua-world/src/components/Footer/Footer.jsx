
import styles from './Footer.module.css'

function Footer({ logo, text, year }) {
    return (
        <footer className={styles.footer}>
            <h2>{logo}</h2>
            <p>{text}</p>
            <span>© {year} {logo}. Все права защищены.</span>
        </footer>
    )
}

export default Footer