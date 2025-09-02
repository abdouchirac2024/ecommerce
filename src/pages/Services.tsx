const Services = () => {
  return (
    <main>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Nos Services</h1>
          <p className="text-lg lg:text-xl text-primary-foreground/90 max-w-3xl">
            Solutions e-commerce complètes: vente, logistique, paiement, marketing et assistance client.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Catalogue & Sourcing",
              desc: "Sélection et vérification de fournisseurs locaux. Négociation et contrôle qualité.",
            },
            {
              title: "Logistique & Livraison",
              desc: "Réseau de transport fiable. Suivi des colis. Livraison express en ville.",
            },
            {
              title: "Paiements",
              desc: "Mobile Money, cartes, virements. Transactions sécurisées et rapides.",
            },
            {
              title: "Marketing",
              desc: "Campagnes digitales, réseaux sociaux, influenceurs, fidélisation.",
            },
            {
              title: "Support 24/7",
              desc: "Assistance multicanale réactive: chat, email, téléphone.",
            },
            {
              title: "Analytics",
              desc: "Tableaux de bord, suivi des ventes, optimisation continue.",
            },
          ].map((s, i) => (
            <article key={i} className="product-card p-6">
              <h2 className="text-xl font-semibold mb-2 text-foreground">{s.title}</h2>
              <p className="text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <div className="bg-card border border-border rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Vous avez un projet ?</h2>
          <p className="text-muted-foreground mb-6">
            Discutons de vos besoins et bâtissons ensemble votre succès.
          </p>
          <a href="mailto:contact@africamarket.com" className="btn-hero inline-block">Nous contacter</a>
        </div>
      </section>
    </main>
  );
};

export default Services;