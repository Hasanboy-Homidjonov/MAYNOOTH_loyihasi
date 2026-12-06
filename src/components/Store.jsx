import { interiorIdeas } from "../data/data"

function Store() {
  return (
    <section className="store" id="store">
      <h2 className="section-heading">Looking For What’s New In Store?</h2>

      <div className="store-grid">
        {interiorIdeas.map((idea) => (
          <article className="store-card" key={idea.id}>
            <img className="store-image" src={idea.img} alt={idea.title} />
            <h3 className="card-title">{idea.title}</h3>
            <p className="store-description">{idea.description}</p>
            <a className="card-link" href="#sale">{idea.buttonText}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Store