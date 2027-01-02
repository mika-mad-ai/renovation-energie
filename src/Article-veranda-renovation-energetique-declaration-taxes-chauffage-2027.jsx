import React from 'react';
import useSeo from './useSeo';

// En-tête et pied de page locaux, alignés sur le style du reste du site.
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
        <p className="text-gray-400">Votre Rénovation Énergétique, Simplifiée & Financée.</p>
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

const PUBLISHED = '2027-01-02';
const PATH = '/blog/veranda-renovation-energetique-declaration-taxes-chauffage-2027';
const IMG = '/blog/veranda-renovation-energetique-declaration-taxes-chauffage-2027.jpg';
const TITLE = "Véranda : déclaration, taxes et chauffage, ce qu'il faut savoir avant de se lancer en 2027";
const DESC =
  "Déclaration préalable ou permis, taxe d'aménagement, taxe foncière, chauffage et confort d'été : les points à vérifier avant de construire ou de rénover une véranda sans mauvaise surprise.";

export default function ArticleVeranda2027() {
  useSeo({
    title: `${TITLE} | RenoHab`,
    description: DESC,
    path: PATH,
    image: IMG,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESC,
      image: `https://renohab.fr${IMG}`,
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
      about: ['Véranda', 'Déclaration préalable', 'Taxe d\'aménagement', 'Chauffage'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">Publié le 2 janvier 2027 · Bâti</p>

          <h1>{TITLE}</h1>

          <img
            src={IMG}
            alt="Véranda accolée à une maison"
            className="rounded-2xl w-full h-auto"
            width="1200"
            height="800"
          />

          <p className="lead">
            Une véranda, c'est de la lumière en plus et des mètres carrés gagnés, mais aussi une
            grande surface vitrée qui peut devenir une étuve l'été et un frigo l'hiver. Avant de
            signer un devis, il faut maîtriser quatre sujets : l'autorisation d'urbanisme, les
            taxes, le chauffage et le confort thermique. Voici les repères essentiels.
          </p>

          <h2>1. Déclaration préalable ou permis de construire ?</h2>
          <p>
            Selon les informations de Service-Public, le régime dépend de la surface créée :
          </p>
          <ul>
            <li><strong>Jusqu'à 20 m²</strong> : une déclaration préalable suffit.</li>
            <li><strong>Jusqu'à 40 m²</strong> en zone urbaine couverte par un PLU, à condition que la surface totale après travaux ne dépasse pas le seuil qui impose le recours à un architecte.</li>
            <li><strong>Au-delà</strong> : un permis de construire est nécessaire.</li>
            <li><strong>Au-delà de 150 m²</strong> de surface de plancher totale : recours obligatoire à un architecte.</li>
          </ul>
          <p>
            En secteur protégé (abords d'un monument historique, site patrimonial remarquable),
            l'instruction est plus longue et l'avis de l'architecte des Bâtiments de France
            peut imposer des matériaux ou des teintes. Vérifiez aussi le règlement de votre PLU
            et, en copropriété ou en lotissement, le règlement interne. Démarrer sans
            autorisation expose à une régularisation coûteuse, voire à une remise en état, et
            complique la vente.
          </p>

          <h2>2. Taxes : ce qui change dans votre budget</h2>
          <ul>
            <li><strong>Taxe d'aménagement</strong> : une véranda close et couverte entre généralement dans les surfaces taxables. Elle est due une seule fois, après l'autorisation d'urbanisme.</li>
            <li><strong>Taxe foncière</strong> : une véranda fermée et chauffée est assimilée à de la surface habitable et peut augmenter la valeur locative cadastrale, donc votre taxe foncière chaque année. Une déclaration des travaux auprès de l'administration fiscale est à faire dans les 90 jours suivant leur achèvement.</li>
          </ul>
          <p>
            Renseignez-vous auprès de votre mairie sur les taux locaux : ils varient fortement
            d'une commune à l'autre.
          </p>

          <h2>3. Chauffée ou non chauffée : un choix qui change tout</h2>
          <h3>La véranda non chauffée</h3>
          <p>
            Fermée par une porte ou une baie vers la maison, elle joue le rôle d'<strong>espace
            tampon</strong> : elle protège une partie de la façade du vent et capte la chaleur du
            soleil en mi-saison. C'est la solution la plus économe, mais elle ne se comptera pas
            comme une pièce à vivre toute l'année.
          </p>
          <h3>La véranda chauffée, ouverte sur la maison</h3>
          <p>
            C'est une extension à part entière. Elle peut entrer dans le champ de la
            réglementation environnementale RE2020, avec des exigences plus ou moins lourdes
            selon la surface créée : les sources divergent sur les seuils exacts, demandez donc
            à votre constructeur une <strong>étude thermique</strong> et confirmez les obligations
            applicables en mairie avant de commander. Autre risque : une véranda ouverte sur
            le salon, mal conçue, augmente les déperditions de la maison et alourdit la facture
            de chauffage.
          </p>

          <h2>4. Isolation, vitrage et confort d'été</h2>
          <ul>
            <li><strong>Vitrage</strong> : privilégiez un double vitrage performant à contrôle solaire, voire un triple vitrage selon l'exposition.</li>
            <li><strong>Toiture</strong> : un toit entièrement vitré est la première source de surchauffe. Panneaux pleins isolés, toiture mixte ou vitrage à facteur solaire bas sont à étudier.</li>
            <li><strong>Protections solaires</strong> : stores extérieurs, volets ou brise-soleil coûtent moins cher que de la climatisation et sont plus efficaces posés à l'extérieur.</li>
            <li><strong>Ventilation</strong> : ouvrants hauts et bas pour un tirage naturel en été.</li>
            <li><strong>Menuiserie</strong> : profilés avec rupture de pont thermique et étanchéité soignée au raccord avec le mur existant.</li>
          </ul>

          <h2>5. Chauffer sans plomber la facture</h2>
          <p>
            Un chauffage d'appoint électrique classique fonctionne mal dans un volume très
            vitré. Si la véranda est habitée l'hiver, le plus cohérent est de prolonger
            le réseau de chauffage existant ou d'installer un équipement performant
            dimensionné sur une étude sérieuse. Une <a href="/pompe-a-chaleur">pompe à chaleur</a>{' '}
            bien dimensionnée peut couvrir la maison et la véranda, à condition de tenir compte de
            ce volume supplémentaire dans le calcul de puissance.
          </p>

          <h2>Aides : que peut-on espérer ?</h2>
          <p>
            La création d'une véranda est une extension et non un travail de rénovation énergétique :
            elle n'ouvre en principe pas droit à MaPrimeRénov' ni aux primes CEE. Les aides restent
            envisageables pour les travaux de rénovation de la maison elle-même (isolation,
            chauffage). Les règles évoluant souvent, faites valider chaque poste avec un
            conseiller France Rénov' avant de signer.
          </p>

          <h2>La checklist avant de signer</h2>
          <ol>
            <li>Confirmez en mairie la procédure (déclaration préalable ou permis) et les règles du PLU.</li>
            <li>Décidez si la véranda sera chauffée ou simple espace tampon.</li>
            <li>Exigez une étude thermique et les valeurs de performance (vitrage, profilés, toiture).</li>
            <li>Prévoyez dès le devis les protections solaires.</li>
            <li>Anticipez taxe d'aménagement et taxe foncière dans votre budget.</li>
            <li>Vérifiez les assurances : garantie décennale de l'entreprise et dommages-ouvrage.</li>
          </ol>

          <h2>Et le reste de la maison ?</h2>
          <p>
            Avant d'ajouter des mètres carrés, vérifiez que les existants sont performants. Estimez votre
            niveau avec notre <a href="/dpe-gratuit">DPE gratuit</a>, testez vos aides avec le
            simulateur de <a href="/">la page d'accueil</a> et retrouvez nos autres guides dans le{' '}
            <a href="/blog">blog RenoHab</a>.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Par où commencer vos travaux ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Audit, plan de travaux, montage des aides : RenoHab vous accompagne pour rénover dans le bon ordre.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Étudier une pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
