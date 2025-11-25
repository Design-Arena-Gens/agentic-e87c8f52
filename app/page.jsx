export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Fatigue constante ? Ballonnements ? Digestion lente ?</h1>
            <p className="lead">
              Et si votre foie ?tait surcharg? ? Avec <strong>Liver Cleanse & Detox</strong>, offrez ? votre foie un nettoyage profond et naturel.
            </p>
            <ul className="hero-bullets">
              <li>?? Chardon-Marie (silymarine) ? soutien du foie</li>
              <li>?? Pissenlit ? drainage doux</li>
              <li>? Curcuma ? action antioxydante</li>
            </ul>
            <div className="cta-group">
              <a id="acheter" href="#acheter-section" className="btn btn-primary btn-lg">Commander maintenant</a>
              <a href="#ingredients" className="btn btn-ghost">Voir la formule</a>
            </div>
            <p className="meta">Formule v?g?tale ? Sans OGM ? Fabriqu? selon les bonnes pratiques</p>
          </div>
          <div className="hero-media">
            <img src="/bottle.png" alt="Flacon Liver Cleanse & Detox" />
          </div>
        </div>
      </section>

      <section id="benefices" className="benefits section">
        <div className="container grid-3">
          <div className="card">
            <h3>All?ge la sensation de lourdeur</h3>
            <p>Une association pens?e pour accompagner les fonctions d??limination et soutenir le confort digestif.</p>
          </div>
          <div className="card">
            <h3>Routine simple</h3>
            <p>2 g?lules par jour avec un verre d?eau, au cours d?un repas.</p>
          </div>
          <div className="card">
            <h3>Qualit? et tra?abilit?</h3>
            <p>Ingr?dients s?lectionn?s et fabrication conforme aux standards de qualit?.</p>
          </div>
        </div>
      </section>

      <section id="ingredients" className="ingredients section">
        <div className="container">
          <h2>Ingr?dients cl?s</h2>
          <div className="ingredients-list">
            <article className="ingredient">
              <h4>Chardon-Marie (silymarine)</h4>
              <p>Traditionnellement utilis? pour le soutien de la fonction h?patique.</p>
            </article>
            <article className="ingredient">
              <h4>Pissenlit</h4>
              <p>Plante connue pour favoriser l??limination et l??quilibre hydrique.</p>
            </article>
            <article className="ingredient">
              <h4>Curcuma</h4>
              <p>Source de curcumino?des antioxydants. ? consommer dans le cadre d?un mode de vie sain.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="acheter-section" className="purchase section">
        <div className="container purchase-inner">
          <div className="price-card">
            <h2>Votre cure bien-?tre</h2>
            <p className="price"><span>24,90?</span> / 30 jours</p>
            <ul className="list">
              <li>60 g?lules v?g?tales</li>
              <li>Sans gluten ? Sans OGM</li>
              <li>Livraison 48-72h</li>
            </ul>
            <a className="btn btn-primary btn-lg" href="#">Ajouter au panier</a>
            <p className="mini">Paiement s?curis? ? Retours sous 30 jours</p>
          </div>
          <div className="guarantees">
            <div className="guarantee">
              <strong>Transparence</strong>
              <p>?tiquetage clair et simple, sans promesses irr?alistes.</p>
            </div>
            <div className="guarantee">
              <strong>Respect</strong>
              <p>Formule con?ue pour s?int?grer ? votre quotidien.</p>
            </div>
            <div className="guarantee">
              <strong>Conseil</strong>
              <p>Demandez l?avis de votre professionnel de sant? si n?cessaire.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq section">
        <div className="container">
          <h2>FAQ</h2>
          <details>
            <summary>Combien de g?lules par jour ?</summary>
            <p>2 g?lules par jour avec un grand verre d?eau, de pr?f?rence au cours d?un repas.</p>
          </details>
          <details>
            <summary>Puis-je le prendre en continu ?</summary>
            <p>Utilisez selon vos besoins dans le cadre d?un mode de vie sain. Demandez conseil ? un professionnel si vous avez une condition m?dicale, prenez un traitement, ?tes enceinte ou allaitez.</p>
          </details>
          <details>
            <summary>Y a-t-il des allerg?nes ?</summary>
            <p>Formule v?g?tale. V?rifiez l??tiquette si vous avez des allergies sp?cifiques.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
