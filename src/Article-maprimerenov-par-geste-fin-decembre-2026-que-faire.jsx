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

const PUBLISHED = '2026-12-11';
const PATH = '/blog/maprimerenov-par-geste-fin-decembre-2026-que-faire';

export default function ArticleMaPrimeRenovParGesteFin2026() {
  useSeo({
    title: "MaPrimeRénov' par geste : fin le 31 décembre 2026 — votre dossier est-il protégé ? | RenoHab",
    description:
      "Le parcours par geste de MaPrimeRénov' ferme au 31 décembre 2026. Dossier en cours, devis signé : êtes-vous couvert ? Que faire en urgence et quelles alternatives en 2027 ?",
    path: PATH,
    image: '/blog/maprimerenov-par-geste-fin-decembre-2026-que-faire.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "MaPrimeRénov' par geste : fin le 31 décembre 2026 — votre dossier est-il protégé ?",
      description:
        "Le parcours par geste de MaPrimeRénov' ferme au 31 décembre 2026. Dossier en cours, devis signé : êtes-vous couvert ? Que faire en urgence et quelles alternatives en 2027 ?",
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
      about: ["MaPrimeRénov'", 'Rénovation énergétique', 'Aides 2026', 'Par geste'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 11 déc. 2026 · Aides
          </p>

          <h1>MaPrimeRénov' par geste : fin le 31 décembre 2026 — votre dossier est-il protégé ?</h1>

          <img
            src="/blog/maprimerenov-par-geste-fin-decembre-2026-que-faire.jpg"
            alt="Travaux d'isolation — MaPrimeRénov' par geste fin décembre 2026"
            className="w-full rounded-xl mb-6"
            loading="eager"
          />

          <p className="lead">
            Le 9 décembre 2026, le ministre du Logement a annoncé l'arrêt du financement
            MaPrimeRénov' pour les travaux dits « par geste ». Le 31 décembre est désormais
            la date limite pour déposer un dossier. Si vous avez un devis signé, un dossier
            en cours ou un chantier prévu en 2027, voici ce que vous devez savoir — et les
            actions à engager dans les jours qui viennent.
          </p>

          <h2>Ce qui s'arrête le 31 décembre 2026</h2>
          <p>
            Le <strong>parcours par geste</strong> de MaPrimeRénov' permettait de financer
            isolément un ou plusieurs gestes de rénovation : isolation des combles, des murs
            ou des planchers, remplacement des fenêtres, installation d'une VMC double flux,
            pose d'un chauffe-eau thermodynamique ou d'un poêle à bois, etc.
          </p>
          <p>
            À compter du 1er janvier 2027, ce parcours n'existe plus pour la grande majorité
            des ménages. <strong>Seule exception confirmée</strong> : les ménages aux revenus
            les plus modestes (profils « Bleu » et « Jaune ») pourront continuer à bénéficier
            de certaines aides par geste pour des équipements de chauffage décarboné
            (pompe à chaleur, chaudière à granulés) dans des conditions précisées par décret.
            Pour tous les autres, les travaux mono-geste d'isolation, de menuiseries ou de
            ventilation ne seront plus subventionnés par MaPrimeRénov'.
          </p>
          <p>
            Ce changement s'inscrit dans une réduction significative du budget de l'Anah :
            l'enveloppe MaPrimeRénov' passerait de 3,2 milliards d'euros en 2026 à environ
            2,1 milliards d'euros pour 2027, selon les dernières informations disponibles.
          </p>

          <h2>Votre dossier est-il protégé après le 31 décembre ?</h2>
          <p>
            La situation dépend du stade d'avancement de votre démarche au 31 décembre 2026 :
          </p>

          <h3>1. Dossier déposé et engagé par l'Anah</h3>
          <p>
            Si votre dossier a déjà reçu une <strong>décision d'engagement financier</strong>
            (notification Anah), vous êtes couvert : la prime est acquise et sera versée à
            réception de votre facture acquittée, dans les délais réglementaires habituels.
            Faites réaliser vos travaux en 2027 sans attendre davantage.
          </p>

          <h3>2. Dossier déposé avant le 31 décembre mais pas encore engagé</h3>
          <p>
            L'Anah a réservé une <strong>enveloppe de 133,5 millions d'euros</strong> pour
            traiter en 2027 les demandes de rénovation par geste déposées en 2026 et n'ayant
            pas encore fait l'objet d'un engagement financier. Autrement dit, si vous avez
            bien soumis votre dossier avant le 31 décembre, vous restez dans la file d'attente
            et vous devriez être indemnisé, dans la limite de cette enveloppe.
          </p>
          <p>
            <strong>Important :</strong> cette enveloppe est plafonnée. En cas de flux de
            dossiers exceptionnel en fin d'année, les délais d'instruction pourraient
            s'allonger. Ne tardez pas à finaliser votre dossier sur{' '}
            <strong>maprimerenov.gouv.fr</strong> si ce n'est pas encore fait.
          </p>

          <h3>3. Devis signé, dossier pas encore déposé</h3>
          <p>
            Vous avez un devis d'artisan RGE signé mais vous n'avez pas encore créé de
            dossier sur la plateforme de l'Anah ? <strong>Vous avez jusqu'au 31 décembre
            2026 pour déposer.</strong> Un devis signé ne suffit pas : c'est le dépôt en
            ligne du dossier qui « date » votre demande.
          </p>
          <p>
            Si la date du 31 décembre est dépassée avant que vous ayez pu déposer, votre
            dossier sera rejeté au titre du parcours par geste. Priorité absolue : connectez-vous
            à maprimerenov.gouv.fr maintenant.
          </p>

          <h3>4. Travaux envisagés mais devis non encore signé</h3>
          <p>
            Si vous n'avez pas encore de devis, il est très difficile de boucler un dossier
            complet d'ici au 31 décembre 2026. Tournez-vous vers les alternatives présentées
            ci-dessous pour 2027.
          </p>

          <h2>Ce qui reste disponible en 2027 pour les travaux mono-geste</h2>
          <p>
            La suppression du parcours par geste de MaPrimeRénov' ne signifie pas la
            disparition de toute aide pour les travaux d'isolation ou de menuiseries. Plusieurs
            dispositifs restent accessibles :
          </p>
          <ul>
            <li>
              <strong>Les Certificats d'Économies d'Énergie (CEE)</strong> : les primes
              énergie versées par les fournisseurs d'énergie (EDF, TotalEnergies, etc.)
              continuent de financer l'isolation des combles, des murs et des planchers, le
              remplacement des fenêtres ou l'installation de VMC. Ces primes sont cumulables
              avec la TVA à 5,5 % sur les travaux.{' '}
              <a href="/blog/cee-2026-prime-energie-comment-en-profiter">
                Comment obtenir la prime CEE →
              </a>
            </li>
            <li>
              <strong>La TVA à 5,5 %</strong> : sur l'ensemble des travaux d'amélioration
              énergétique réalisés par un professionnel dans une résidence principale ou
              secondaire achevée depuis plus de deux ans. Ce taux réduit reste en vigueur.
            </li>
            <li>
              <strong>L'éco-PTZ</strong> : ce prêt à taux zéro finance jusqu'à 50 000 € de
              travaux sans condition de revenus, sur 20 ans. Il est disponible auprès des
              banques partenaires et peut couvrir des travaux par geste ou des bouquets.{' '}
              <a href="/blog/eco-ptz-2027-financement-renovation-apres-maprimerenov">
                Guide complet sur l'éco-PTZ 2027 →
              </a>
            </li>
            <li>
              <strong>MaPrimeRénov' ampleur</strong> : si votre logement est classé E, F
              ou G et que vous envisagez un projet ambitieux (saut d'au moins deux classes DPE),
              le parcours accompagné reste ouvert et peut financer 50 % à 70 % du coût selon
              vos revenus. C'est la voie la plus subventionnée en 2027.{' '}
              <a href="/dpe-gratuit">Estimer votre DPE gratuitement →</a>
            </li>
          </ul>

          <h2>Les actions à engager sans attendre</h2>
          <ul>
            <li>
              <strong>Si vous avez un devis RGE en main</strong> : déposez votre dossier sur
              maprimerenov.gouv.fr avant le 31 décembre 2026, même si votre dossier n'est pas
              entièrement complet — vous pourrez le compléter ultérieurement.
            </li>
            <li>
              <strong>Si vous avez déjà déposé</strong> : vérifiez l'état d'avancement de
              votre dossier (statut « en cours d'instruction » ou « engagé »). Répondez
              rapidement à toute demande de pièce complémentaire de l'Anah.
            </li>
            <li>
              <strong>Si vous partez de zéro</strong> : faites réaliser un{' '}
              <a href="/dpe-gratuit">diagnostic de performance énergétique</a>, puis
              contactez un Accompagnateur Rénov' pour évaluer si une rénovation d'ampleur
              est envisageable — elle reste très bien subventionnée en 2027.
            </li>
            <li>
              <strong>Dans tous les cas</strong> : demandez à votre artisan RGE une
              attestation confirmant la date de signature du devis — ce document peut être
              utile en cas de litige sur l'éligibilité de votre dossier.
            </li>
          </ul>

          <h2>Et pour les passoires thermiques (F et G) ?</h2>
          <p>
            Les propriétaires de logements classés F ou G sont doublement concernés. D'un
            côté, l'interdiction de mise en location des logements classés{' '}
            <strong>G est en vigueur depuis le 1er janvier 2025</strong>, et celle des{' '}
            <strong>F s'appliquera en 2028</strong>. De l'autre, la fin du parcours par geste
            les prive d'une possibilité de rénovation partielle. La bonne nouvelle : pour ces
            logements, le parcours accompagné (rénovation d'ampleur) reste ouvert et constitue
            la voie la plus efficace pour sortir de la situation de passoire, bénéficier des
            aides maximales et échapper aux interdictions.{' '}
            <a href="/blog">
              Découvrir tous nos guides sur les passoires thermiques →
            </a>
          </p>
          <p>
            En tant qu'Accompagnateur Rénov' agréé, RenoHab vous aide à monter votre dossier
            de rénovation d'ampleur, à sélectionner des artisans RGE qualifiés et à mobiliser
            toutes les aides auxquelles vous avez droit — CEE, éco-PTZ, MaPrimeRénov' ampleur.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre dossier, sécurisé avant le 31 décembre</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab monte votre dossier MaPrimeRénov' et coordonne les artisans RGE. Ne laissez pas la date limite vous dépasser.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/#simulateur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Simuler mes aides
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
