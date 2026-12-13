import React from 'react';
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

const PUBLISHED = '2026-12-13';
const PATH = '/blog/primo-accedant-renovation-energetique-achat-travaux-2026';

export default function ArticlePrimoAccedantRenovation2026() {
  useSeo({
    title: "Primo-accédant et rénovation énergétique : financer l'achat et les travaux en 2026 | RenoHab",
    description:
      "PTZ dans l'ancien, éco-PTZ jusqu'à 50 000 €, MaPrimeRénov', CEE : comment un primo-accédant peut financer simultanément l'achat d'un logement à rénover et les travaux énergétiques en 2026.",
    path: PATH,
    image: '/blog/primo-accedant-renovation-energetique-achat-travaux-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Primo-accédant et rénovation énergétique : financer l'achat et les travaux en même temps en 2026",
      description:
        "PTZ dans l'ancien, éco-PTZ jusqu'à 50 000 €, MaPrimeRénov', CEE : comment un primo-accédant peut financer simultanément l'achat d'un logement à rénover et les travaux énergétiques en 2026.",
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
      about: ['Primo-accédant', 'PTZ', 'Éco-PTZ', 'MaPrimeRénov\'', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 13 déc. 2026 · Aides & financement
          </p>

          <h1>Primo-accédant et rénovation énergétique : financer l'achat et les travaux en même temps en 2026</h1>

          <img
            src="/blog/primo-accedant-renovation-energetique-achat-travaux-2026.jpg"
            alt="Couple de primo-accédants devant une maison ancienne à rénover, tenant un trousseau de clés"
            className="rounded-xl w-full object-cover mb-6"
            loading="lazy"
          />

          <p className="lead">
            Acheter un logement ancien moins cher parce qu'il est énergivore, puis le rénover
            avec des aides — c'est la stratégie des primo-accédants avisés en 2026. PTZ dans
            l'ancien, <strong>éco-PTZ jusqu'à 50 000 €</strong>, MaPrimeRénov', primes CEE :
            ces dispositifs peuvent se cumuler, à condition de respecter un ordre précis. Voici
            le guide complet pour ne rien rater.
          </p>

          <h2>Pourquoi les passoires thermiques sont une opportunité pour les primo-accédants</h2>
          <p>
            Un logement classé <strong>F ou G</strong> se négocie en moyenne{' '}
            <strong>10 à 20 % moins cher</strong> qu'un bien équivalent de classe C ou D.
            Cette décote, liée à l'interdiction de louer les passoires (G depuis 2025, F en 2028),
            s'applique à l'achat en résidence principale.
          </p>
          <p>
            Pour un primo-accédant, l'équation est souvent gagnante : acheter une passoire à
            prix réduit, financer la rénovation avec les aides disponibles, et se retrouver
            propriétaire d'un logement confortable, valorisé et aux charges allégées.
          </p>
          <p>
            Avant de signer, faites systématiquement évaluer le <strong>coût des travaux
            nécessaires</strong> par un professionnel. Votre{' '}
            <a href="/dpe-gratuit">simulation DPE</a> ou un audit énergétique préalable vous
            donnera une base de négociation solide.
          </p>

          <h2>Le PTZ dans l'ancien : jusqu'à 100 000 € sans intérêts (sous conditions)</h2>
          <p>
            Le Prêt à Taux Zéro (PTZ) est accessible aux primo-accédants dans l'immobilier
            ancien <strong>en zones B2 et C</strong> (villes moyennes et zones rurales), à
            condition que les <strong>travaux représentent au moins 25 % du coût total de
            l'opération</strong> (achat + travaux).
          </p>
          <ul>
            <li>Plafond de l'opération : variable selon la zone géographique et la composition
                du foyer.</li>
            <li>Montant financé par le PTZ : jusqu'à 40 % du coût total en zone B2.</li>
            <li>Condition de ressources : le PTZ est soumis à des plafonds de revenus.</li>
            <li>Les travaux pris en compte doivent améliorer la performance énergétique ou
                remettre le logement aux normes de décence.</li>
          </ul>
          <p>
            En zone A et A bis (grandes métropoles), le PTZ dans l'ancien n'est
            <strong> pas accessible</strong>. Dans ce cas, l'éco-PTZ devient le principal
            levier de financement.
          </p>

          <h2>L'éco-PTZ : jusqu'à 50 000 € sans intérêts, sans conditions de revenus</h2>
          <p>
            L'<strong>éco-PTZ</strong> est un prêt à taux zéro dédié aux travaux de rénovation
            énergétique. Contrairement au PTZ, il n'impose <strong>aucun plafond de revenus</strong>
            et est accessible à tous les propriétaires occupants, y compris les primo-accédants.
          </p>
          <p>
            Ses plafonds en 2026 :
          </p>
          <ul>
            <li><strong>50 000 €</strong> remboursables sur 20 ans pour une rénovation d'ampleur
                (au moins deux gestes d'isolation + changement de système de chauffage, ou saut
                de deux classes DPE).</li>
            <li><strong>30 000 €</strong> sur 15 ans pour des travaux isolés (isolation, chauffage,
                ventilation, etc.).</li>
          </ul>
          <p>
            L'éco-PTZ se <strong>cumule avec le PTZ</strong> depuis le 21 mars 2025. Un
            primo-accédant en zone B2 peut donc financer son achat via le PTZ + un crédit
            immobilier classique, et financer les travaux via l'éco-PTZ + les aides (MaPrimeRénov',
            CEE). Ces deux prêts sont souscrits auprès de la banque finançant votre crédit
            principal, ce qui simplifie les démarches.
          </p>

          <h2>MaPrimeRénov' et CEE : comment y accéder en tant que primo-accédant ?</h2>
          <p>
            MaPrimeRénov' est réservée aux travaux réalisés dans votre <strong>résidence
            principale</strong>. En tant que primo-accédant qui vient d'acheter un logement,
            vous y êtes éligible dès que le bien devient votre résidence principale.
          </p>
          <h3>Ce qui reste accessible en décembre 2026</h3>
          <p>
            Depuis le 1er septembre 2026, le parcours par geste de MaPrimeRénov' est restreint.
            Pour un logement acheté en passoire thermique (F ou G), la voie la plus intéressante
            est le <strong>parcours d'ampleur</strong> :
          </p>
          <ul>
            <li>Jusqu'à <strong>80 % de 40 000 € HT</strong> de travaux pris en charge pour
                les ménages très modestes.</li>
            <li>Obligatoire : un <strong>Accompagnateur Rénov' agréé</strong> (comme RenoHab)
                pour monter le dossier et coordonner les artisans RGE.</li>
            <li>Condition : logement classé E, F ou G avant travaux, avec au moins deux postes
                d'isolation réalisés.</li>
          </ul>
          <p>
            Les <strong>primes CEE</strong>, elles, restent accessibles pour l'isolation, la
            pompe à chaleur, la VMC et d'autres gestes, sans restriction de revenus et
            cumulables avec l'éco-PTZ. Elles sont versées par les fournisseurs d'énergie et
            ne dépendent pas du budget annuel de l'État.
          </p>

          <h2>Le bon ordre des étapes pour un primo-accédant</h2>
          <ol>
            <li>
              <strong>Avant l'achat</strong> : faire réaliser un <a href="/dpe-gratuit">DPE</a>
              ou un audit énergétique pour évaluer le potentiel et estimer les travaux. Négocier
              le prix en tenant compte de la décote de la passoire.
            </li>
            <li>
              <strong>Montage du financement</strong> : valider le PTZ + éco-PTZ auprès de votre
              banque avant la signature du compromis. L'éco-PTZ est souscrit en même temps que
              le crédit principal.
            </li>
            <li>
              <strong>Après la signature</strong> : contacter un Accompagnateur Rénov' dès
              l'emménagement pour monter le dossier MaPrimeRénov' et le plan de travaux. Le
              dépôt de dossier <strong>doit précéder</strong> la signature des devis d'artisans.
            </li>
            <li>
              <strong>Engagement CEE</strong> : pour chaque geste (isolation, PAC, VMC…),
              s'engager auprès d'un fournisseur d'énergie <strong>avant la signature du
              devis</strong> pour obtenir la prime CEE.
            </li>
            <li>
              <strong>Réalisation des travaux</strong> : uniquement avec des artisans{' '}
              <strong>RGE</strong>, condition sine qua non pour toutes les aides publiques.
            </li>
          </ol>

          <h2>Un exemple chiffré</h2>
          <p>
            Maison de 100 m² classée F en zone B2, achetée 180 000 € (au lieu de 220 000 €
            pour un logement équivalent de classe C). Travaux estimés : 45 000 €.
          </p>
          <ul>
            <li><strong>PTZ</strong> (25 % de l'opération en zone B2) : jusqu'à 56 250 €
                sans intérêts sur le financement de l'achat.</li>
            <li><strong>Éco-PTZ</strong> : 50 000 € pour rénovation d'ampleur (sur 20 ans,
                sans intérêts).</li>
            <li><strong>MaPrimeRénov' (parcours d'ampleur)</strong> pour ménage à revenus
                intermédiaires : environ 40 à 50 % des 40 000 € HT de travaux éligibles, soit
                16 000 à 20 000 €.</li>
            <li><strong>Primes CEE</strong> cumulées : 2 000 à 5 000 € selon les gestes
                réalisés.</li>
          </ul>
          <p>
            Dans ce scénario, le reste à charge réel sur les travaux peut descendre à{' '}
            <strong>20 000–27 000 €</strong>, financés par l'éco-PTZ. L'économie sur l'achat
            (40 000 €) dépasse largement ce reste à charge, et le logement est transformé
            d'une passoire en un bien performant.
          </p>

          <h2>Les pièges à éviter</h2>
          <ul>
            <li>
              <strong>Ne pas signer le devis avant l'engagement CEE</strong> : la prime est
              perdue si les travaux sont commencés avant l'accord du fournisseur d'énergie.
            </li>
            <li>
              <strong>Ne pas vérifier la certification RGE de l'artisan</strong> : sans elle,
              aucune aide (MaPrimeRénov', CEE, éco-PTZ) n'est accordée. Vérifiez sur
              france-renov.gouv.fr.
            </li>
            <li>
              <strong>Sous-estimer le délai</strong> : entre l'achat, le dépôt de dossier, et
              la réception des travaux, comptez 6 à 18 mois. Prévoir un logement provisoire ou
              accepter de vivre en chantier pendant cette période.
            </li>
            <li>
              <strong>Oublier la date limite du 31 décembre 2026</strong> : le parcours par
              geste de MaPrimeRénov' ferme au 31 décembre 2026 pour les logements hors F/G.
              Si vous achetez une passoire F ou G, vous pouvez encore accéder aux aides par
              geste jusqu'au 31 décembre 2027 — mais agir tôt sécurise votre dossier.
            </li>
          </ul>

          <h2>Conclusion : primo-accédant + rénovation, une équation gagnante</h2>
          <p>
            En 2026, acheter une passoire thermique et la rénover reste l'une des meilleures
            stratégies pour accéder à la propriété à moindre coût. La clé : combiner intelligemment
            PTZ, éco-PTZ, MaPrimeRénov' et CEE, en respectant strictement l'ordre des étapes.
            RenoHab, en tant qu'<strong>Accompagnateur Rénov' agréé</strong>, prend en charge
            le montage de dossier de bout en bout — de l'audit énergétique jusqu'au versement
            des aides — pour que vous puissiez vous concentrer sur votre installation.
          </p>
          <p>
            Consultez aussi notre guide sur l'
            <a href="/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov">éco-PTZ 2027</a>{' '}
            et notre article sur la <a href="/pompe-a-chaleur">pompe à chaleur</a> pour compléter
            votre plan de financement.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre projet dès l'achat, financé et accompagné</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab vous aide à monter votre dossier de rénovation en même temps que votre achat :
            audit, aides, artisans RGE. Simulez vos aides en 2 minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/#simulateur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Simuler mes aides
            </a>
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Évaluer mon DPE
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
