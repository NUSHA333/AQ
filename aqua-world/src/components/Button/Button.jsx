import './Button.css'

function Button({ text, color = 'blue', onClick }) {
    return (
        <button
            className={`custom-button ${color}`}
            onClick={onClick}
        >
            {text}
        </button>
    )
}

export default Button