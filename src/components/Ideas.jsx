import ideas from "../data/data"

function Ideas() {
  return (
    <section className="ideas" id="ideas">
      <h2 className="section-heading">
        Get Some Inspiration From Our Refreshing Ideas
      </h2>

      <div className="ideas-grid">
        {ideas.map((idea) => (
          <article className="idea-card" key={idea.id}>
            <img className="idea-image" src={idea.img} alt={idea.title} />
            <h3 className="card-title">{idea.title}</h3>
            <a className="card-link" href="#store">{idea.buttonText}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Ideas