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

const PUBLISHED = '2026-12-15';
const PATH = '/blog/passoires-fg-sursis-location-senat-decembre-2026';

export default function ArticlePassoiresFgSursisLocationSenatDecembre2026() {
  useSeo({
    title: "Passoires F et G : interdiction de louer, sursis parlementaire — ce que les bailleurs doivent retenir | RenoHab",
    description:
      "L'Assemblée nationale a voté en novembre la suppression de l'interdiction de louer les passoires, mais une commission l'a rétablie avec un sursis en décembre. Le Sénat examine le texte depuis le 15 décembre 2026 : état des lieux pour tout bailleur avec un logement classé F ou G.",
    path: PATH,
    image: '/blog/passoires-fg-sursis-location-senat-decembre-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Passoires thermiques F et G : interdiction de louer, sursis parlementaire — ce que les bailleurs doivent retenir en décembre 2026",
      description:
        "L'Assemblée nationale a voté en novembre la suppression de l'interdiction de louer les passoires, mais une commission l'a rétablie avec un sursis en décembre. Le Sénat examine le texte depuis le 15 décembre 2026 : état des lieux pour tout bailleur avec un logement classé F ou G.",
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
      about: ['Passoire thermique', 'DPE', 'Location', 'Loi logement', 'Bailleur', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 15 déc. 2026 · Location
          </p>

          <h1>Passoires thermiques F et G : interdiction de louer, sursis parlementaire — ce que les bailleurs doivent retenir en décembre 2026</h1>

          <img
            src="/blog/passoires-fg-sursis-location-senat-decembre-2026.jpg"
            alt="Étiquette DPE classement énergétique F et G passoire thermique bailleur"
            className="rounded-xl w-full object-cover max-h-80 mb-8"
            loading="eager"
          />

          <p className="lead">
            Alors que le Sénat commence l'examen du projet de loi logement le 15 décembre 2026, les
            propriétaires bailleurs de logements classés F ou G se posent une question cruciale : vont-ils
            bénéficier d'un sursis avant d'être contraints de rénover ? La réponse courte est : pas encore,
            et peut-être jamais sous la forme annoncée. Voici ce que les textes prévoient aujourd'hui et
            pourquoi il serait imprudent d'attendre.
          </p>

          <h2>Le calendrier d'interdiction actuel, toujours en vigueur</h2>
          <p>
            La loi Climat et Résilience de 2021 a fixé un calendrier progressif d'interdiction de mise en
            location pour les logements énergivores, fondé sur le{' '}
            <a href="/dpe-gratuit">Diagnostic de Performance Énergétique (DPE)</a> :
          </p>
          <ul>
            <li>
              <strong>Classe G</strong> : interdiction de louer en vigueur depuis le{' '}
              <strong>1er janvier 2025</strong>. Un logement classé G ne peut plus faire l'objet d'un
              nouveau bail ni d'un renouvellement.
            </li>
            <li>
              <strong>Classe F</strong> : interdiction prévue au <strong>1er janvier 2028</strong>.
            </li>
            <li>
              <strong>Classe E</strong> : interdiction prévue au <strong>1er janvier 2034</strong>.
            </li>
          </ul>
          <p>
            En France, l'Observatoire national de la rénovation énergétique (ONRE) recensait environ
            3,1 millions de résidences principales classées F ou G au 1er janvier 2026, soit 10 % du parc
            de logements. Pour les propriétaires bailleurs concernés, l'enjeu est considérable.
          </p>

          <h2>Ce qu'a voté l'Assemblée nationale en novembre 2026</h2>
          <p>
            Le 17 novembre 2026, les députés ont adopté, par 108 voix contre 102, un amendement supprimant
            purement et simplement l'interdiction de louer les passoires thermiques. Ce vote a créé une vive
            inquiétude chez les associations de locataires et les acteurs de la rénovation, et une relative
            euphorie chez une partie des bailleurs.
          </p>
          <p>
            Mais ce vote ne modifie pas les règles actuellement en vigueur : il s'inscrit dans le cadre du
            projet de loi « relance et décentralisation du logement », dont le parcours parlementaire est
            loin d'être terminé. Une disposition votée en séance plénière peut encore être modifiée en
            commission mixte paritaire, au Sénat ou lors d'une nouvelle lecture.
          </p>

          <h2>Le rétablissement de l'interdiction par la commission (8 décembre)</h2>
          <p>
            Le 8 décembre 2026, la commission des affaires économiques de l'Assemblée nationale a rétabli
            l'interdiction de louer, mais avec un dispositif plus souple : un <strong>sursis de trois à
            cinq ans</strong> serait accordé aux bailleurs qui s'engagent à lancer des travaux de
            rénovation avant le 1er janvier 2030.
          </p>
          <ul>
            <li>
              <strong>Maison individuelle</strong> : sursis de <strong>3 ans</strong> pour les bailleurs
              signant un contrat de travaux avant le 1er janvier 2030.
            </li>
            <li>
              <strong>Logement en copropriété</strong> : sursis de <strong>5 ans</strong>, tenant compte
              des délais inhérents aux décisions en assemblée générale.
            </li>
          </ul>
          <p>
            Ce compromis vise à maintenir le principe de la rénovation obligatoire tout en reconnaissant
            les difficultés pratiques — disponibilité des artisans RGE, délais de financement, procédures
            en copropriété. Il ne supprime pas l'interdiction : il la conditionne à un engagement de travaux.
          </p>

          <h2>Le Sénat examine le texte depuis le 15 décembre 2026</h2>
          <p>
            À partir du 15 décembre 2026, le Sénat prend le relais pour examiner ce projet de loi logement.
            Plusieurs scénarios restent possibles :
          </p>
          <ol>
            <li>
              Le Sénat adopte le texte dans la version rétablie par la commission, avec le sursis de 3-5 ans
              sous engagement de travaux.
            </li>
            <li>
              Le Sénat modifie à nouveau le texte — en durcissant ou en assouplissant les conditions du
              sursis.
            </li>
            <li>
              Une commission mixte paritaire (CMP) tentera de rapprocher les positions des deux chambres,
              probablement début 2027.
            </li>
          </ol>
          <p>
            En l'absence de promulgation, <strong>le calendrier de la loi Climat et Résilience reste le
            seul texte applicable</strong>. L'interdiction de louer les F en 2028 est toujours en vigueur.
          </p>

          <h2>Pourquoi les bailleurs ne doivent pas attendre</h2>
          <p>
            Plusieurs raisons plaident pour agir maintenant plutôt qu'espérer un sursis :
          </p>
          <ul>
            <li>
              <strong>L'incertitude législative est totale.</strong> Le texte peut encore être rejeté,
              renvoyé en nouvelle lecture ou vidé de ses dispositions sur les passoires lors de la CMP.
              Miser sur un sursis qui n'est pas encore loi revient à prendre un risque réglementaire majeur.
            </li>
            <li>
              <strong>Les délais de rénovation sont longs.</strong> Entre le premier rendez-vous avec un
              Accompagnateur Rénov', le dépôt du dossier MaPrimeRénov', le choix des artisans RGE et
              l'exécution des travaux, il faut compter en moyenne 12 à 18 mois. En partant en 2027, vous
              arriverez juste en 2028 — sans marge.
            </li>
            <li>
              <strong>Les aides sont généreuses mais en cours de réduction.</strong> Le parcours par geste
              de MaPrimeRénov' ferme au 31 décembre 2026. Les{' '}
              <a href="/pompe-a-chaleur">primes CEE pour les pompes à chaleur</a> sont progressivement
              ajustées. Plus vous attendez, moins les aides sont certaines.
            </li>
            <li>
              <strong>La valeur de votre bien est en jeu.</strong> Un logement rénové à la classe C ou D
              se loue plus facilement, à un loyer plus élevé, et se revend avec une prime verte. La
              décote d'une passoire thermique atteint 10 à 20 % dans les villes moyennes, davantage
              dans les grandes métropoles.
            </li>
          </ul>

          <h2>Que faire concrètement si vous êtes bailleur avec un logement F ou G ?</h2>
          <h3>1. Faites (ou refaites) votre DPE</h3>
          <p>
            Si votre DPE date d'avant le 1er janvier 2026, il a été établi avec l'ancien coefficient
            de conversion électrique (2,3). Depuis cette date, ce coefficient est passé à 1,9, et
            descendra à 1,7 au 1er janvier 2027. Certains logements peuvent gagner une ou deux classes
            sans travaux : vérifiez votre situation avec un{' '}
            <a href="/dpe-gratuit">DPE actualisé</a>.
          </p>
          <h3>2. Réalisez un audit énergétique</h3>
          <p>
            L'audit énergétique est obligatoire avant toute mise en vente d'un logement F ou G depuis
            avril 2023. Il est fortement recommandé avant des travaux : il identifie les postes les plus
            rentables (isolation des combles, pompe à chaleur, menuiseries) et détermine le montant
            d'aides auxquelles vous pouvez prétendre.
          </p>
          <h3>3. Utilisez le simulateur RenoHab</h3>
          <p>
            Avant de solliciter le moindre devis, estimez le gain énergétique et le reste à charge
            prévisible grâce à notre{' '}
            <a href="/#simulateur">simulateur d'aides à la rénovation</a>. Il intègre MaPrimeRénov',
            les CEE, l'éco-PTZ et les aides locales pour votre adresse.
          </p>
          <h3>4. Faites-vous accompagner par un Accompagnateur Rénov' agréé</h3>
          <p>
            En tant qu'Accompagnateur Rénov' agréé par l'Anah, RenoHab prend en charge la constitution
            de votre dossier de financement, la coordination des artisans RGE et le suivi de chantier.
            Pour une <a href="/blog">rénovation d'ampleur</a> (saut de deux classes DPE minimum),
            l'accompagnement est obligatoire et gratuit pour les ménages très modestes.
          </p>

          <h2>Ce qu'il faut retenir</h2>
          <ul>
            <li>L'interdiction de louer les G est en vigueur depuis janvier 2025. Celle des F est prévue en 2028.</li>
            <li>Un vote de l'Assemblée nationale en novembre 2026 a cherché à supprimer ces interdictions, mais il ne s'applique pas encore.</li>
            <li>La commission des affaires économiques a rétabli l'interdiction en décembre, avec un possible sursis conditionné à l'engagement de travaux.</li>
            <li>Le Sénat examine le texte depuis le 15 décembre 2026 : rien n'est acté.</li>
            <li>Attendre une loi incertaine pour un délai de rénovation de 12 à 18 mois est un pari risqué que les bailleurs prudents éviteront.</li>
          </ul>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre logement est-il concerné par l'interdiction de louer ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab analyse votre DPE, identifie les travaux prioritaires et monte votre dossier
            d'aides. Gratuit, sans engagement, en 48 h.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Simuler mon DPE
            </a>
            <a href="/#simulateur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Estimer mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
