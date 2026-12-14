
import './InfoBlock.css'
import Button from '../Button/Button'

function InfoBlock({ title, description, cards }) {
    return (
        <section className="info" id="info">
            <h2>{title}</h2>
            <p className="info-description">{description}</p>

            <div className="info-cards">
                {cards.map((card, index) => (
                    <div className="info-card" key={index}>
                        <div className="card-icon">{card.icon}</div>
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>

                        <Button
                            text="Подробнее"
                            color="green"
                            onClick={() => alert(card.description)}
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default InfoBlock
