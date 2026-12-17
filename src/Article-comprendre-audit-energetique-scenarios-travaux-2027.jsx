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

const PUBLISHED = '2026-12-17';
const PATH = '/blog/comprendre-audit-energetique-scenarios-travaux-2027';

export default function ArticleComprendreAuditEnergetique2027() {
  useSeo({
    title: "Comprendre son audit énergétique : lire les scénarios et financer ses travaux en 2027 | RenoHab",
    description:
      "Vous avez reçu votre rapport d'audit énergétique et ne savez pas par où commencer ? Guide pratique : comment lire les scénarios de travaux, prioriser, et construire son plan de financement CEE, éco-PTZ et MaPrimeRénov' ampleur en 2027.",
    path: PATH,
    image: '/blog/comprendre-audit-energetique-scenarios-travaux-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Comprendre son audit énergétique : lire les scénarios de travaux et construire son plan de financement en 2027",
      description:
        "Vous avez reçu votre rapport d'audit énergétique et ne savez pas par où commencer ? Guide pratique : comment lire les scénarios de travaux, prioriser, et construire son plan de financement CEE, éco-PTZ et MaPrimeRénov' ampleur en 2027.",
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
      about: ['Audit énergétique', 'Rénovation énergétique', 'MaPrimeRénov', 'Plan de financement travaux'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 17 décembre 2026 · Guide pratique
          </p>

          <h1>Comprendre son audit énergétique : comment lire les scénarios de travaux et construire son plan de financement en 2027</h1>

          <img
            src="/blog/comprendre-audit-energetique-scenarios-travaux-2027.jpg"
            alt="Professionnel qualifié réalisant un audit énergétique dans une maison individuelle pour préparer un plan de travaux"
            className="rounded-2xl w-full object-cover mb-6"
            loading="lazy"
          />

          <p className="lead">
            Un audit énergétique, c'est un document d'une trentaine de pages, avec des tableaux, des
            projections de consommation et plusieurs scénarios de travaux. Beaucoup de propriétaires
            le reçoivent… et ne savent pas quoi en faire. Pourtant, c'est la clé qui ouvre les aides
            les plus généreuses en 2027. Voici comment lire votre rapport et en tirer un plan d'action concret.
          </p>

          <h2>Pourquoi l'audit énergétique est devenu incontournable en 2027</h2>
          <p>
            Depuis le 1er janvier 2024, le recours à un{' '}
            <strong>Mon Accompagnateur Rénov' (MAR)</strong> agréé — et donc à un audit énergétique
            préalable — est obligatoire pour accéder au{' '}
            <strong>parcours accompagné de MaPrimeRénov'</strong> (rénovation d'ampleur). En 2027,
            ce parcours devient le principal chemin vers les aides les plus importantes : jusqu'à
            70 % des travaux financés pour les ménages les plus modestes, avec des plafonds de
            dépenses éligibles pouvant atteindre 40 000 €.
          </p>
          <p>
            L'audit sert aussi lors d'une vente : il est{' '}
            <strong>obligatoire pour vendre une maison individuelle classée F, G ou E</strong>. Mais
            son usage le plus stratégique reste la planification des travaux — c'est à lui qu'on
            revient pour décider quoi faire, dans quel ordre et avec quelles aides.
          </p>

          <h2>Que contient un rapport d'audit énergétique ?</h2>
          <p>
            Réalisé par un professionnel spécifiquement qualifié (pas un simple diagnostiqueur DPE),
            l'audit comprend :
          </p>
          <ul>
            <li>
              <strong>Une description précise du bâtiment</strong> : surfaces, parois, menuiseries,
              système de chauffage, ventilation, classe DPE actuelle et consommation mesurée en
              kWh/m²/an.
            </li>
            <li>
              <strong>Un état des déperditions</strong> : toiture, murs, plancher, fenêtres, ponts
              thermiques. Cette cartographie montre où votre maison perd le plus d'énergie.
            </li>
            <li>
              <strong>Deux scénarios de travaux minimum</strong> (parfois trois), chacun indiquant
              la classe DPE atteinte, les économies d'énergie estimées et une fourchette de coût.
            </li>
          </ul>

          <h3>Le scénario A et le scénario B : comment les lire</h3>
          <p>
            L'audit doit obligatoirement proposer au moins un parcours atteignant la classe{' '}
            <strong>BBC Rénovation (B ou A)</strong>, et un autre s'arrêtant au minimum à la classe{' '}
            <strong>D ou C</strong>. Les scénarios sont toujours présentés en deux niveaux :
          </p>
          <ul>
            <li>
              <strong>Scénario A</strong> (ou « ambitieux ») : rénovation globale, en général
              isolation complète + chauffage renouvelable + ventilation. Coût élevé, mais accès
              aux aides maximales et quasi-élimination de la facture énergie.
            </li>
            <li>
              <strong>Scénario B</strong> (ou « intermédiaire ») : gain de deux classes minimum,
              condition d'accès à MaPrimeRénov' ampleur. C'est souvent le scénario le plus
              pertinent pour rentabiliser les aides publiques.
            </li>
          </ul>
          <p>
            Regardez systématiquement <strong>le gain de classe DPE</strong> de chaque scénario :
            c'est ce chiffre qui conditionne l'éligibilité aux aides. Un gain de deux classes (ex.
            F → D) ouvre le parcours accompagné ; trois classes ou plus (ex. F → C) débloque les
            plafonds de dépenses supérieurs.
          </p>

          <h2>Comment prioriser les travaux indiqués dans l'audit</h2>
          <p>
            Le rapport liste des travaux, mais ne vous dit pas forcément dans quel ordre les faire.
            Voici la logique à suivre :
          </p>
          <ul>
            <li>
              <strong>L'enveloppe d'abord</strong> : isolation des combles, puis des murs, puis du
              plancher bas. Réduire les déperditions avant de dimensionner le chauffage permet
              d'installer une PAC moins puissante — et donc moins chère.
            </li>
            <li>
              <strong>Le chauffage ensuite</strong> : remplacer la chaudière fossile par une{' '}
              <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a> une fois l'isolation terminée.
              Depuis le 1er janvier 2027, MaPrimeRénov' ampleur exige qu'aucun chauffage au gaz ne
              reste dans les maisons individuelles à l'issue du chantier.
            </li>
            <li>
              <strong>La ventilation en parallèle</strong> : une VMC double flux se pose idéalement
              lors des travaux d'isolation, pour éviter d'ouvrir deux fois les plafonds.
            </li>
          </ul>
          <p>
            Si votre budget ne permet pas tout en une fois, votre MAR peut vous aider à phaser les
            travaux sur deux à trois ans, tout en maintenant l'éligibilité aux aides.
          </p>

          <h2>Construire son plan de financement à partir de l'audit</h2>
          <p>
            L'audit indique les coûts estimés des travaux. À partir de là, vous pouvez construire
            votre plan de financement en combinant les aides disponibles en 2027 :
          </p>
          <ul>
            <li>
              <strong>MaPrimeRénov' ampleur (parcours accompagné)</strong> : de 40 % à 70 % des
              travaux selon vos revenus, sur un plafond de 30 000 € pour un gain de deux classes
              et 40 000 € pour trois classes ou plus. L'audit est la pièce-maîtresse du dossier.
            </li>
            <li>
              <strong>Prime CEE</strong> : cumulable avec MaPrimeRénov', elle peut financer une
              part complémentaire des travaux d'isolation, de ventilation ou d'installation d'une
              PAC via les offres intégrées ADEME pour le chauffage.
            </li>
            <li>
              <strong>Éco-PTZ</strong> : jusqu'à 50 000 € sans intérêts, sans conditions de
              revenus, pour compléter l'autofinancement. Consultez notre article sur{' '}
              <a href="/blog">l'éco-PTZ 2027</a> pour les modalités.
            </li>
            <li>
              <strong>TVA à 5,5 %</strong> : applicable sur l'ensemble des travaux d'amélioration
              de la performance énergétique réalisés par un artisan RGE, quel que soit le scénario
              choisi.
            </li>
          </ul>
          <p>
            Pour les ménages modestes ou très modestes, le cumul de ces aides peut couvrir 80 à
            90 % du montant total des travaux. Votre MAR constitue et dépose les dossiers pour
            vous — c'est l'une de ses missions principales.
          </p>

          <h3>L'audit est-il financé ?</h3>
          <p>
            Oui, en partie. MaPrimeRénov' prend en charge une fraction du coût de l'audit
            énergétique réglementaire (hors obligation de vente) : le montant varie selon votre
            profil de revenus. Les ménages dits « aisés » n'y ont pas accès. Comptez en général
            entre 800 € et 1 500 € pour un audit complet réalisé par un professionnel qualifié ;
            la durée de validité du rapport est de <strong>cinq ans</strong>.
          </p>

          <h2>Comment utiliser l'audit avec votre Mon Accompagnateur Rénov'</h2>
          <p>
            Dans le cadre du parcours accompagné, le MAR prend souvent en charge la réalisation ou
            la coordination de l'audit. Il traduit ensuite les recommandations en un{' '}
            <strong>plan de travaux chiffré</strong>, sélectionne des artisans RGE, compare les
            devis et monte le dossier de demande d'aide sur la plateforme Anah. Son intervention est
            comprise dans les honoraires qui font eux-mêmes l'objet d'une prise en charge partielle.
          </p>
          <p>
            Pour choisir votre MAR, vérifiez toujours son agrément dans l'annuaire officiel France
            Rénov' et demandez au moins deux offres comparatives. Depuis 2026, les agréments sont
            territoriaux : un opérateur d'un autre département ne peut pas forcément intervenir chez
            vous.
          </p>
          <p>
            En tant qu'<strong>Accompagnateur Rénov' agréé</strong>,{' '}
            <a href="/">RenoHab</a> réalise l'audit, constitue les dossiers d'aides et coordonne les
            artisans RGE du premier rendez-vous jusqu'à la réception de chantier. Utilisez notre{' '}
            <a href="/dpe-gratuit">simulateur DPE gratuit</a> pour évaluer votre situation actuelle
            avant de démarrer.
          </p>

          <h2>En résumé : trois actions concrètes</h2>
          <ul>
            <li>
              <strong>Lisez le tableau récapitulatif des scénarios</strong> : retenez le scénario
              qui vous fait gagner au moins deux classes DPE, identifiez les travaux listés et le
              coût estimé.
            </li>
            <li>
              <strong>Calculez vos aides potentielles</strong> en croisant le coût des travaux avec
              votre profil de revenus (sur le simulateur MaPrimeRénov' de l'Anah) et en ajoutant
              les CEE et l'éco-PTZ.
            </li>
            <li>
              <strong>Contactez un MAR agréé</strong> pour transformer le rapport en dossier
              d'aides : c'est lui qui dépose et suit la demande auprès de l'Anah.
            </li>
          </ul>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Démarrez votre rénovation d'ampleur en 2027</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab est Accompagnateur Rénov' agréé : nous réalisons l'audit, constituons le dossier et coordonnons les artisans RGE pour vous.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Simuler mon DPE gratuit
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Étudier une PAC
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
