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

const PUBLISHED = '2026-12-14';
const PATH = '/blog/pompe-a-chaleur-grand-froid-hiver-2026-2027';

export default function ArticlePacGrandFroid20262027() {
  useSeo({
    title: "Pompe à chaleur par grand froid : fonctionnement, dégivrage et astuces pour l'hiver 2026-2027 | RenoHab",
    description:
      "Votre PAC tourne en continu, fume ou semble moins chauffer par temps très froid ? Découvrez pourquoi le COP chute sous −5 °C, comment fonctionne le dégivrage et les gestes concrets pour passer l'hiver sans mauvaise surprise.",
    path: PATH,
    image: '/blog/pompe-a-chaleur-grand-froid-hiver-2026-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Pompe à chaleur par grand froid : comprendre, optimiser et ne pas paniquer quand il gèle",
      description:
        "Votre PAC tourne en continu, fume ou semble moins chauffer par temps très froid ? Découvrez pourquoi le COP chute sous −5 °C, comment fonctionne le dégivrage et les gestes concrets pour passer l'hiver sans mauvaise surprise.",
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
      about: ['Pompe à chaleur', 'Grand froid', 'Chauffage', 'Hiver', 'COP'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 14 déc. 2026 · Chauffage
          </p>

          <h1>Pompe à chaleur par grand froid : comprendre, optimiser et ne pas paniquer quand il gèle</h1>

          <img
            src="/blog/pompe-a-chaleur-grand-froid-hiver-2026-2027.jpg"
            alt="Unité extérieure de pompe à chaleur couverte de givre en hiver par grand froid"
            className="rounded-xl w-full object-cover max-h-80 mb-8"
            loading="eager"
          />

          <p className="lead">
            Votre pompe à chaleur tourne en continu, émet un nuage de vapeur ou semble peiner à
            maintenir la température de consigne ? Ces comportements sont souvent normaux dès que le
            mercure descend sous −3 °C. Voici ce qui se passe réellement dans votre installation, et
            les gestes concrets pour traverser un coup de froid sans sur-consommation ni panne.
          </p>

          <h2>Pourquoi le COP chute par grand froid — et ce que ça signifie concrètement</h2>
          <p>
            Le <strong>COP</strong> (coefficient de performance) mesure l'efficacité d'une pompe à
            chaleur : un COP de 3 signifie qu'un kWh d'électricité consommé produit 3 kWh de
            chaleur. Ce ratio n'est pas fixe : il dépend directement de la différence de température
            entre l'air extérieur et l'eau du circuit de chauffage.
          </p>
          <p>
            En conditions standard (7 °C extérieur / 35 °C de départ d'eau), une PAC air/eau
            moderne affiche un COP de 3,5 à 4,5. Lorsque la température extérieure descend à
            −7 °C, ce même COP tombe généralement entre 2,2 et 3,0 selon les modèles. À −15 °C,
            il peut avoisiner 1,8 à 2,2. La machine chauffe toujours — et reste plus économique
            qu'un radiateur électrique (COP 1) — mais elle consomme davantage pour le même résultat.
          </p>
          <p>
            Bonne nouvelle : les <a href="/pompe-a-chaleur">PAC air/eau de nouvelle génération</a>{' '}
            sont conçues pour fonctionner jusqu'à −20 °C voire −25 °C (température de démarrage
            minimale indiquée dans la fiche technique). Votre installation n'est pas en panne : elle
            fait exactement ce pour quoi elle a été dimensionnée.
          </p>

          <h2>Dégivrage, vapeur blanche et bruits inhabituels : ce qui est tout à fait normal</h2>
          <p>
            Par temps froid et humide, du givre se forme sur l'échangeur extérieur. La PAC déclenche
            alors automatiquement un <strong>cycle de dégivrage</strong> toutes les 45 minutes à 2
            heures environ, selon les conditions météo. Pendant 3 à 7 minutes, le circuit s'inverse :
            la machine utilise ses propres calories pour faire fondre la glace.
          </p>
          <p>
            Ce cycle produit des effets visuels et sonores courants que les propriétaires confondent
            parfois avec une panne :
          </p>
          <ul>
            <li><strong>Un nuage de vapeur</strong> s'échappe de l'unité extérieure — c'est simplement la glace qui fond et s'évapore.</li>
            <li><strong>Un bruit de claquement ou de gargouillis</strong> se produit au changement de cycle — normal pour toutes les PAC à détente directe.</li>
            <li><strong>La soufflerie de l'unité extérieure s'arrête</strong> quelques minutes — elle est volontairement coupée pour optimiser le dégivrage.</li>
            <li><strong>Le logement chauffe moins bien pendant 5 à 10 minutes</strong> — le temps que le cycle se termine et que la production reprenne.</li>
          </ul>
          <p>
            Si ces cycles durent plus de 15 minutes ou se produisent en continu, en revanche, il peut
            y avoir un problème à signaler à votre installateur.
          </p>

          <h2>Résistance d'appoint électrique : mode d'urgence ou recours régulier ?</h2>
          <p>
            La quasi-totalité des PAC air/eau embarquent une <strong>résistance électrique
            d'appoint</strong> (parfois appelée « backup heater » ou « appoint électrique »). Elle
            prend le relais lorsque la température extérieure descend en dessous du <em>point
            bivalent</em> de votre installation (souvent autour de −7 °C à −12 °C selon le
            dimensionnement), ou lorsque la demande de chaleur dépasse momentanément la capacité
            de la PAC.
          </p>
          <p>
            Cette résistance a un COP de 1 : chaque kWh consommé produit exactement 1 kWh de
            chaleur. Elle est donc beaucoup moins efficace que la PAC elle-même. Sur un hiver
            français standard, elle représente en moyenne 5 à 15 % de la consommation totale — et
            peut grimper à 20 à 30 % lors des vagues de grand froid.
          </p>
          <p>
            Pour limiter son recours, l'une des meilleures stratégies est de <strong>baisser
            légèrement la consigne de température</strong> (1 à 2 °C) pendant les jours les plus
            froids, et d'activer une loi d'eau adaptée depuis le régulateur de votre PAC si votre
            installateur l'a configurée.
          </p>

          <h2>Cinq gestes pratiques pour traverser un coup de froid sans sur-consommation</h2>
          <ol>
            <li>
              <strong>Vérifiez que l'unité extérieure est dégagée</strong> : neige accumulée,
              feuilles ou givre bloquant les ailettes réduisent les échanges thermiques. Ne versez
              jamais d'eau chaude dessus — laissez le cycle de dégivrage faire son travail.
            </li>
            <li>
              <strong>Maintenez une température de consigne stable</strong> : réduire fortement la
              nuit pour compenser au matin sollicite davantage la résistance d'appoint. Un écart de
              2 °C maximum entre mode nuit et mode jour est recommandé.
            </li>
            <li>
              <strong>Vérifiez la pression du circuit hydraulique</strong> (manomètre sur le module
              intérieur) : la pression doit se situer entre 1 et 2 bar. En dessous de 0,8 bar,
              remettez à niveau via le robinet de remplissage, comme indiqué dans votre notice.
            </li>
            <li>
              <strong>Nettoyez ou remplacez le filtre à air</strong> de l'unité intérieure si votre
              PAC intègre un traitement de l'air. Un filtre encrassé réduit le rendement.
            </li>
            <li>
              <strong>Anticipez les jours Tempo rouge</strong> si vous êtes abonné à ce tarif EDF :
              augmentez la consigne la veille en heures creuses (EJP bleues ou blanches) pour stocker
              de la chaleur dans la dalle ou le ballon tampon, et réduisez-la pendant les heures de
              pointe du lendemain.
            </li>
          </ol>

          <h2>Quand appeler son installateur ?</h2>
          <p>
            Certains signaux indiquent une vraie anomalie qui nécessite une intervention :
          </p>
          <ul>
            <li>La PAC affiche un <strong>code d'erreur</strong> sur son écran de commande (consultez la notice pour l'interpréter).</li>
            <li>L'unité extérieure reste <strong>gelée en permanence</strong>, même après plusieurs cycles de dégivrage.</li>
            <li>Le logement ne monte plus en température malgré la résistance d'appoint active.</li>
            <li>Un <strong>bruit de frottement ou de craquement métallique</strong> continu — signe d'un problème mécanique sur le compresseur ou les ailettes.</li>
            <li>Une <strong>fuite de fluide frigorigène</strong> (tâches huileuses sur l'unité extérieure, gel asymétrique).</li>
          </ul>
          <p>
            Pour rappel, la maintenance annuelle obligatoire de votre PAC (vérification du circuit
            frigorifique au-delà de 2 kg de fluide, nettoyage, contrôle électrique) est le meilleur
            moyen d'éviter ces pannes hivernales. Si vous n'avez pas réalisé l'entretien de cet
            automne, c'est le moment de le planifier — idéalement avant les prochaines nuits de gel.
          </p>

          <h2>Et si la PAC tombe en panne lors d'un grand froid ?</h2>
          <p>
            Si votre PAC s'arrête totalement par −10 °C, activez sans attendre le <strong>mode
            secours</strong> de votre thermostat (souvent symbolisé par un bonhomme de neige ou
            « Emergency »). Cela force la résistance d'appoint à fonctionner seul, limitant le risque
            de gel des canalisations. Assurez-vous que votre contrat d'entretien inclut une
            intervention d'urgence, et gardez le numéro de votre installateur à portée de main.
          </p>
          <p>
            Pour aller plus loin et évaluer la performance réelle de votre installation avant l'hiver
            prochain, consultez notre guide{' '}
            <a href="/dpe-gratuit">DPE gratuit</a> ou utilisez notre{' '}
            <a href="/#simulateur">simulateur d'aides à la rénovation</a>. Si votre PAC a plus de
            10 ans ou si votre logement reste difficile à chauffer malgré une installation récente,
            un <a href="/blog">audit énergétique complet</a> peut révéler des déperditions cachées
            (isolation insuffisante, ponts thermiques) qui réduisent l'efficacité de votre
            chauffage.
          </p>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre PAC est-elle bien dimensionnée ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Un mauvais dimensionnement est la première cause de sous-performance par grand froid.
            RenoHab évalue gratuitement votre installation et vous conseille sur les options de
            remplacement ou d'optimisation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Étudier ma PAC
            </a>
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler mon DPE
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
