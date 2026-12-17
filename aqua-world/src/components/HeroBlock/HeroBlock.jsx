import styles from './HeroBlock.module.css'
import Button from '../Button/Button'
import heroImage from '../../assets/hero.jpg'

function HeroBlock({ title, description, buttonText }) {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>{title}</h1>
                <p>{description}</p>
                <Button
                    text={buttonText}
                    color="blue"
                    onClick={() => document.getElementById('info').scrollIntoView({ behavior: 'smooth' })}
                />
            </div>

            <img className={styles.heroImage} src={heroImage} alt="Подводный мир" />
        </section>
    )
}

export default HeroBlock
