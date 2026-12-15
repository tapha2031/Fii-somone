import "./AboutPage.css"
function AboutPage(){
    return (
        <main className="about-page">

      {/* HERO */}
      <section className="about-hero">

        <p className="section-eyebrow">
          À propos de FiiSomone
        </p>

        <h1>
          Une vision de Somone à travers la nature, la culture et le temps.
        </h1>

        <p>
          FiiSomone n’est pas une plateforme de réservation.
          C’est une invitation à découvrir l’âme de Somone.
        </p>

      </section>


      {/* MISSION */}
      <section className="about-mission">

        <h2>Notre mission</h2>

        <p>
          Mettre en valeur la beauté naturelle de Somone :
          sa lagune, ses mangroves, ses plages et sa vie locale.
        </p>

        <p>
          Encourager une découverte respectueuse et authentique,
          loin du tourisme de masse.
        </p>

      </section>


      {/* VALUES */}
      <section className="about-values">

        <div className="value">
          <h3>Nature</h3>
          <p>Préserver les écosystèmes uniques de Somone.</p>
        </div>

        <div className="value">
          <h3>Culture</h3>
          <p>Valoriser la vie locale et les traditions.</p>
        </div>

        <div className="value">
          <h3>Authenticité</h3>
          <p>Montrer Somone telle qu’elle est réellement.</p>
        </div>

      </section>

    </main>
    );
}

export default AboutPage;