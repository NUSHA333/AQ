
import './HeroBlock.css'
import Button from '../Button/Button'
import heroImage from '../../assets/hero.jpg'

function HeroBlock({ title, description, buttonText }) {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>{title}</h1>
                <p>{description}</p>
                <Button
                    text={buttonText}
                    color="blue"
                    onClick={() => document.getElementById('info').scrollIntoView({ behavior: 'smooth' })}
                />
            </div>

            <img src={heroImage} alt="Подводный мир" />
        </section>
    )
}

export default HeroBlock
