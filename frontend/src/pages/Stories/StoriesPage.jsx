import "./StoriesPage.css"
function StoriesPage(){
    return(
        <main className="stories-page">

      {/* HERO */}
      <section className="stories-hero">

        <p className="section-eyebrow">
          Histoires de Somone
        </p>

        <h1>
          Comprendre Somone à travers ses histoires.
        </h1>

        <p>
          Lagune, mangroves, vie locale et culture —
          chaque histoire révèle une partie de son identité.
        </p>

      </section>


      {/* STORIES LIST */}
      <section className="stories-list">

        <article className="story-item">
          <h2>La lagune de Somone</h2>
          <p>Un écosystème unique entre terre et mer où la nature vit en équilibre.</p>
        </article>

        <article className="story-item">
          <h2>Les mangroves</h2>
          <p>Pourquoi elles sont essentielles à la biodiversité locale.</p>
        </article>

        <article className="story-item">
          <h2>Le rythme de vie à Somone</h2>
          <p>Un quotidien calme entre pêche, nature et traditions.</p>
        </article>

      </section>

    </main>
    )
}

export default StoriesPage;