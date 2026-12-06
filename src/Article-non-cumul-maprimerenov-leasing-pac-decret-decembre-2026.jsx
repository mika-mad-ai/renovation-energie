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

const PUBLISHED = '2026-12-06';
const PATH = '/blog/non-cumul-maprimerenov-leasing-pac-decret-decembre-2026';

export default function ArticleNonCumulMaPrimeRenovLeasingPac() {
  useSeo({
    title: "Non-cumul MaPrimeRénov' et leasing social PAC : le décret de décembre 2026 expliqué | RenoHab",
    description:
      "Un décret publié au Journal officiel début décembre 2026 interdit de cumuler MaPrimeRénov' avec le leasing social pompe à chaleur de l'ADEME. Qui est concerné, ce qui reste possible, et les démarches à suivre.",
    path: PATH,
    image: '/blog/non-cumul-maprimerenov-leasing-pac-decret-decembre-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Non-cumul MaPrimeRénov' et leasing social PAC : le décret de décembre 2026 expliqué",
      description:
        "Un décret publié au Journal officiel début décembre 2026 interdit de cumuler MaPrimeRénov' avec le leasing social pompe à chaleur de l'ADEME. Qui est concerné, ce qui reste possible, et les démarches à suivre.",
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
      about: ['MaPrimeRénov', 'Pompe à chaleur', 'Leasing social', 'Aides rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 6 déc. 2026 · Aides & réglementation
          </p>

          <h1>Non-cumul MaPrimeRénov' et leasing social PAC : le décret de décembre 2026 expliqué</h1>

          <img
            src="/blog/non-cumul-maprimerenov-leasing-pac-decret-decembre-2026.jpg"
            alt="Pompe à chaleur air/eau installée devant une maison individuelle"
            className="w-full rounded-xl my-6 object-cover"
            loading="lazy"
          />

          <p className="lead">
            Un décret publié au Journal officiel début décembre 2026 (n°&nbsp;2026-1118) interdit
            désormais de cumuler <strong>MaPrimeRénov' « par geste »</strong> avec les offres
            intégrées de pompe à chaleur sélectionnées par l'ADEME — autrement dit le{' '}
            <strong>leasing social PAC</strong> lancé à l'automne 2026. Cette interdiction de cumul
            surprend certains ménages qui avaient souscrit au dispositif en espérant bénéficier des
            deux aides pour le même équipement. Voici ce que le texte change concrètement.
          </p>

          <h2>Le leasing social PAC : rappel du dispositif</h2>
          <p>
            Lancé à l'automne 2026, le leasing social pompe à chaleur est un dispositif d'État
            permettant à des <strong>ménages modestes propriétaires de maisons individuelles</strong>{' '}
            d'accéder à une pompe à chaleur air/eau via un contrat de location longue durée,
            sans avance de frais. L'offre — intégrée, pose incluse — est sélectionnée par
            l'ADEME parmi des prestataires agréés qui proposent un tarif encadré.
          </p>
          <p>
            Le leasing couvre l'installation complète et l'entretien, avec une mensualité réduite
            grâce aux financements publics intégrés à l'offre. L'idée était de rendre la
            décarbonation du chauffage accessible aux foyers qui ne peuvent pas avancer des milliers
            d'euros, même avec des aides.
          </p>

          <h2>Ce qu'interdit le décret n°&nbsp;2026-1118</h2>
          <p>
            Le décret modifie le décret du 14 janvier 2020 encadrant la prime de transition
            énergétique (MaPrimeRénov'). Il ajoute, après le 1° du II de l'article 3, un alinéa
            qui pose une règle simple : <strong>le même équipement ne peut pas être financé à la
            fois par MaPrimeRénov' « par geste » et par une offre intégrée sélectionnée par
            l'ADEME</strong>, même si cette offre ne couvre qu'une partie des travaux.
          </p>
          <p>
            En pratique, cela signifie que si vous avez souscrit (ou signez) un contrat de leasing
            social PAC via un prestataire agréé ADEME, vous ne pouvez pas, pour ce même
            équipement, déposer également un dossier MaPrimeRénov' par geste pour la
            pompe à chaleur.
          </p>
          <ul>
            <li>L'interdiction porte uniquement sur le <strong>cumul pour les mêmes travaux</strong>.</li>
            <li>Elle ne supprime pas MaPrimeRénov' pour les pompes à chaleur en général.</li>
            <li>Elle ne concerne pas les travaux <em>autres</em> que la PAC couverts par le leasing (par exemple, une isolation distincte pourrait rester éligible).</li>
          </ul>

          <h2>Qui est réellement concerné&nbsp;?</h2>
          <p>
            Ce décret cible un profil très précis :
          </p>
          <ul>
            <li>
              <strong>Ménages à revenus modestes ou très modestes</strong> (conditions de ressources
              du leasing social), propriétaires d'une maison individuelle.
            </li>
            <li>
              Ayant <strong>signé ou envisageant de signer un contrat de leasing PAC</strong> avec
              un prestataire de la liste ADEME.
            </li>
            <li>
              Et qui espéraient, en plus, obtenir la prime MaPrimeRénov' par geste pour le
              même équipement.
            </li>
          </ul>
          <p>
            Si vous avez installé une pompe à chaleur air/eau de façon classique (achat direct,
            devis artisan RGE, hors offre intégrée ADEME), <strong>cette règle ne vous touche
            pas</strong>. Vous continuez à bénéficier normalement de MaPrimeRénov'.
          </p>

          <h2>Ce qui ne change pas : MaPrimeRénov' reste ouverte pour les PAC classiques</h2>
          <p>
            Il est important de le souligner : <strong>MaPrimeRénov' n'est pas supprimée pour
            les pompes à chaleur</strong>. Le forfait par geste pour une PAC air/eau reste en
            vigueur fin 2026 et varie entre <strong>3&nbsp;000&nbsp;€ et 5&nbsp;000&nbsp;€</strong>{' '}
            selon les revenus du foyer (dans la limite d'un plafond de dépenses de 12&nbsp;000&nbsp;€).
          </p>
          <p>
            Ce forfait peut toujours être cumulé avec les <strong>Certificats d'Économies
            d'Énergie (CEE)</strong> et la <strong>TVA à 5,5&nbsp;%</strong> sur la pose, ce qui
            représente un reste à charge significativement réduit pour de nombreux ménages.
          </p>
          <p>
            En revanche, l'avenir de ce forfait en 2027 reste incertain : le projet de loi de
            finances en cours de discussion au Parlement prévoit une réduction importante des
            crédits de MaPrimeRénov'. Le Sénat doit se prononcer courant décembre 2026. Dans ce
            contexte, <strong>déposer son dossier avant fin décembre 2026</strong> peut être
            judicieux si votre projet est prêt — le montant de la prime est en principe arrêté à
            la date de dépôt de la demande selon l'arrêté du 25 août 2026.
          </p>

          <h2>Que faire si vous êtes dans le cas de cumul interdit&nbsp;?</h2>
          <p>
            Si vous avez souscrit au leasing social et espériez en plus MaPrimeRénov', voici
            les options :
          </p>
          <ol>
            <li>
              <strong>Maintenir le leasing</strong> et renoncer à MaPrimeRénov' pour la PAC :
              dans de nombreux cas, le leasing intègre déjà une aide substantielle qui rend le
              reste à charge faible.
            </li>
            <li>
              <strong>Résilier le leasing</strong> (si le contrat le permet et si vous êtes encore
              dans le délai de rétractation) et financer la PAC de façon classique pour accéder
              à MaPrimeRénov'. Vérifiez les conditions contractuelles avant toute décision.
            </li>
            <li>
              <strong>Consulter un Accompagnateur Rénov'</strong> agréé pour comparer les deux
              scénarios chiffrés, en tenant compte des CEE, de la TVA réduite et de l'Éco-PTZ
              dans les deux cas. <a href="/dpe-gratuit">Une estimation gratuite</a> peut être le
              point de départ.
            </li>
          </ol>

          <h2>L'essentiel à retenir</h2>
          <ul>
            <li>
              Le décret n°&nbsp;2026-1118 interdit le <strong>cumul MaPrimeRénov' par geste +
              leasing social PAC ADEME</strong> pour les mêmes travaux.
            </li>
            <li>
              Cette règle ne supprime <strong>pas</strong> MaPrimeRénov' pour les PAC installées
              hors leasing.
            </li>
            <li>
              Le forfait PAC (3&nbsp;000–5&nbsp;000&nbsp;€) reste accessible en 2026, mais son
              avenir en 2027 dépend du budget en cours de vote.
            </li>
            <li>
              En cas de doute sur votre situation, un <a href="/pompe-a-chaleur">conseiller
              RenoHab</a> peut analyser votre dossier gratuitement et vous orienter vers la
              solution la plus avantageuse.
            </li>
          </ul>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre projet PAC, optimisé et financé</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Leasing, MaPrimeRénov', CEE, Éco-PTZ… RenoHab monte votre dossier d'aides et
            coordonne des artisans RGE pour sécuriser votre installation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Étudier ma pompe à chaleur
            </a>
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Estimer mon DPE
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
