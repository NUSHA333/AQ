import styles from './Button.module.css'

function Button({ text, color = 'blue', onClick }) {
    return (
        <button
            className={`${styles.button} ${styles[color]}`}
            onClick={onClick}
        >
            {text}
        </button>
    )
}

export default Button