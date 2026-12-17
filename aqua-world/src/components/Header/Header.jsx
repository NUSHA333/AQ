
import styles from './Header.module.css'

function Header({ logo, links }) {
    return (
        <header className={styles.header}>
            <h2 className={styles.logo}>{logo}</h2>

            <nav className={styles.nav}>
                {links.map((link, index) => (
                    <a className={styles.link} href={link.href} key={index}>
                        {link.name}
                    </a>
                ))}
            </nav>
        </header>
    )
}

export default Header
