import React from 'react';
import { Link } from 'react-router-dom';
import useSeo from './useSeo';

function ArticleHeader() {
  return (
    <header className="w-full bg-white shadow-soft sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          <a href="/" aria-label="Accueil RenoHab">
            <img src="/RenoHabLogo.webp" alt="RenoHab" className="h-24 md:h-28 w-auto" />
          </a>
          <a
            href="/"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-soft hover:shadow-glow transition-all"
          >
            ← Accueil
          </a>
        </div>
      </div>
    </header>
  );
}

function ArticleFooter() {
  return (
    <footer className="w-full bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 text-center">
        <img src="/RenoHabLogo.webp" alt="RenoHab" className="h-28 w-auto mx-auto mb-3" loading="lazy" />
        <p className="text-gray-400">Votre Rénovation Énergétique, Simplifiée &amp; Financée.</p>
        <p className="mt-6 text-sm text-gray-500">© {new Date().getFullYear()} RenoHab. Tous droits réservés.</p>
        <p className="mt-3 text-sm text-gray-500">
          <a href="/mentions-legales" className="hover:text-emerald-300 transition-colors">Mentions légales</a>
          <span className="mx-2 opacity-60">·</span>
          <a href="/confidentialite" className="hover:text-emerald-300 transition-colors">Politique de confidentialité</a>
        </p>
      </div>
    </footer>
  );
}

const PUBLISHED = '2026-12-18';
const PATH = '/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026';

export default function ArticleDimensionnerPac2026() {
  useSeo({
    title: "Dimensionner sa pompe à chaleur : quelle puissance choisir et pourquoi le bilan de déperditions compte | RenoHab",
    description:
      "Une PAC trop puissante fonctionne mal et s'use plus vite. Comment la puissance se calcule à partir des déperditions, quelles erreurs éviter et quelles questions poser à l'installateur avant de signer.",
    path: PATH,
    image: '/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "Dimensionner sa pompe à chaleur : quelle puissance choisir et pourquoi le bilan de déperditions compte",
      description:
        "Une PAC trop puissante fonctionne mal et s'use plus vite. Comment la puissance se calcule à partir des déperditions, quelles erreurs éviter et quelles questions poser à l'installateur avant de signer.",
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'fr-FR',
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://renohab.fr${PATH}` },
      author: { '@type': 'Organization', name: 'RenoHab', url: 'https://renohab.fr/' },
      publisher: {
        '@type': 'Organization',
        name: 'RenoHab',
        logo: { '@type': 'ImageObject', url: 'https://renohab.fr/logo192-renohab.png' },
      },
      about: ['Dimensionnement pompe à chaleur', 'Bilan de déperditions', 'PAC air/eau', 'Puissance de chauffage'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 18 décembre 2026 · Chauffage
          </p>

          <h1>Dimensionner sa pompe à chaleur : quelle puissance choisir et pourquoi le bilan de déperditions compte</h1>

          <img
            src="/blog/dimensionner-pompe-a-chaleur-puissance-bilan-deperditions-2026.jpg"
            alt="Unité extérieure d'une pompe à chaleur air-eau installée le long d'une maison"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            Avec la bascule des aides vers les primes CEE en 2027, beaucoup de propriétaires
            comparent des devis de pompe à chaleur. Or le critère le plus souvent négligé n'est pas
            la marque : c'est la <strong>puissance</strong>. Une PAC mal dimensionnée consomme plus,
            s'use plus vite et peut même compromettre le versement des aides.
          </p>

          <h2>Pourquoi « plus puissant » n'est pas « mieux »</h2>
          <p>
            Contrairement à une idée reçue, une pompe à chaleur surdimensionnée n'offre pas plus de
            confort. Trop puissante pour les besoins réels de la maison, elle atteint très vite la
            température demandée, s'arrête, puis redémarre : ce sont les 
            <strong>cycles courts</strong>. Conséquences généralement constatées par les
            professionnels :
          </p>
          <ul>
            <li>un rendement moins bon, donc une facture d'électricité plus élevée ;</li>
            <li>une usure prématurée du compresseur ;</li>
            <li>un prix d'achat et une puissance souscrite inutilement plus élevés.</li>
          </ul>
          <p>
            À l'inverse, une machine sous-dimensionnée tourne en permanence par grand froid et
            s'appuie sur l'appoint électrique, ce qui dégrade le coût de fonctionnement.
          </p>

          <h2>Comment la puissance se calcule vraiment</h2>
          <p>
            La bonne méthode part des <strong>déperditions thermiques</strong> du logement, pas de
            sa surface. Le calcul (norme NF EN 12831, DTU 65.16 pour la mise en œuvre) additionne :
          </p>
          <ul>
            <li>les pertes par les murs, la toiture et le plancher bas ;</li>
            <li>les pertes par les fenêtres et les portes ;</li>
            <li>les ponts thermiques ;</li>
            <li>le renouvellement d'air (ventilation et infiltrations).</li>
          </ul>
          <p>
            Ce total est calculé pour la <strong>température extérieure de base</strong> de votre
            commune, c'est-à-dire la température minimale de référence qui dépend de la zone
            climatique et de l'altitude. Il faut ensuite ajouter les besoins en eau chaude sanitaire
            si la PAC les produit, et vérifier la température d'eau nécessaire pour vos radiateurs
            (voir notre article sur la 
            <Link to="/blog/pompe-a-chaleur-haute-temperature-radiateurs-2026">PAC haute température</Link>).
          </p>

          <h2>Les règles de bon sens (et ce qu'exigent les aides)</h2>
          <p>
            Selon les ressources professionnelles, la puissance retenue se situe en général autour
            de 70 à 100 % des déperditions à la température de base, l'appoint couvrant les pics
            les plus rares. Pour les opérations aidées par les CEE, un contrôle de cohérence encadre
            l'écart entre la puissance de la PAC et les déperditions du logement, et une 
            <strong>note de dimensionnement</strong> est demandée. Les seuils précis dépendent de la
            fiche d'opération en vigueur : demandez à votre installateur de vous indiquer celle qui
            s'applique à votre devis.
          </p>
          <p>
            Pour une PAC hybride, c'est une logique différente : la PAC ne couvre qu'une part des
            besoins et la chaudière prend le relais en période froide.
          </p>

          <h2>Les erreurs de dimensionnement les plus fréquentes</h2>
          <ul>
            <li>
              <strong>Reprendre la puissance de l'ancienne chaudière.</strong> Les chaudières sont
              souvent surdimensionnées, et la maison a pu être isolée depuis.
            </li>
            <li>
              <strong>Calculer au m².</strong> Une règle « X W par m² » ignore l'isolation, les
              ouvertures et l'orientation.
            </li>
            <li>
              <strong>Dimensionner avant les travaux d'isolation.</strong> Si vous isolez ensuite,
              la PAC devient trop puissante. L'ordre des chantiers compte (voir notre guide sur l'
              <Link to="/blog/ordre-travaux-renovation-energetique-2026">ordre des travaux</Link>).
            </li>
            <li>
              <strong>Confondre puissance affichée et puissance utile.</strong> La puissance
              annoncée dans le catalogue correspond à des conditions précises ; par grand froid, la
              puissance réellement délivrée est inférieure.
            </li>
            <li>
              <strong>Oublier l'eau chaude sanitaire</strong> ou, au contraire, la compter deux fois.
            </li>
          </ul>

          <h2>Les questions à poser à votre installateur</h2>
          <ol>
            <li>Quel bilan de déperditions avez-vous réalisé, et sur quelles données (visite sur place, audit énergétique) ?</li>
            <li>Quelle température extérieure de base avez-vous retenue pour ma commune ?</li>
            <li>Quelle température de départ d'eau est nécessaire avec mes radiateurs actuels ?</li>
            <li>Quelle part des déperditions la PAC couvre-t-elle, et quand l'appoint se déclenche-t-il ?</li>
            <li>Pouvez-vous me remettre la note de dimensionnement avec le devis ?</li>
          </ol>
          <p>
            Un installateur qui propose une puissance sans visite ni calcul est un signal d'alerte :
            comparez au moins trois devis. Si vous disposez déjà d'un 
            <Link to="/blog/comprendre-audit-energetique-scenarios-travaux-2027">audit énergétique</Link>,
            les déperditions y figurent et constituent une excellente base de discussion.
          </p>

          <h2>Pour aller plus loin</h2>
          <p>
            Pour connaître les prix et les aides actuelles, consultez notre page 
            <Link to="/pompe-a-chaleur">pompe à chaleur</Link>, estimez votre étiquette avec le 
            <Link to="/dpe-gratuit">DPE gratuit</Link>, ou retrouvez l'ensemble de nos conseils dans le 
            <Link to="/blog">blog RenoHab</Link>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : ressources techniques de fabricants et d'installateurs (méthode de calcul
            NF EN 12831, DTU 65.16) ; fiches d'opération CEE applicables aux pompes à chaleur. Les
            seuils exacts sont à vérifier sur le devis et la fiche en vigueur à la date de signature.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Faites vérifier le dimensionnement de votre devis PAC</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab vous met en relation avec des installateurs RGE qui réalisent un vrai bilan de
            déperditions et vous accompagne sur les aides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Étudier ma PAC
            </a>
            <a href="/#simulator" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
