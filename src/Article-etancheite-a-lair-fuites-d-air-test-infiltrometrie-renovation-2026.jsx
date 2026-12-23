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

const PUBLISHED = '2026-12-23';
const PATH = '/blog/etancheite-a-lair-fuites-d-air-test-infiltrometrie-renovation-2026';
const TITLE = "Étanchéité à l'air : pourquoi traquer les fuites avant d'isoler votre logement";
const DESC =
  "Les fuites d'air dégradent le confort et la facture de chauffage. Où elles se cachent, comment les repérer (test à la porte soufflante), comment les traiter et pourquoi il faut ventiler.";
const IMG = '/blog/etancheite-a-lair-fuites-d-air-test-infiltrometrie-renovation-2026.jpg';

export default function ArticleEtancheiteAir2026() {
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
      about: ["Étanchéité à l'air", 'Isolation', "Test d'infiltrométrie", 'Ventilation'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 23 décembre 2026 · Isolation
          </p>

          <h1>{TITLE}</h1>

          <img
            src={IMG}
            alt="Isolation d'une maison : traquer les fuites d'air pour réduire les pertes de chaleur"
            className="w-full rounded-xl my-6 shadow-card"
            loading="lazy"
          />

          <p className="lead">
            Des murs bien isolés ne servent pas à grand-chose si l'air chaud s'échappe par les
            joints, les prises et la trappe de combles. <strong>L'étanchéité à l'air</strong> est le
            grand oublié des projets de rénovation : elle conditionne pourtant le confort, la facture
            de chauffage et l'efficacité des isolants posés.
          </p>

          <h2>1. Qu'est-ce que l'étanchéité à l'air ?</h2>
          <p>
            C'est la capacité de l'enveloppe du logement (murs, toiture, plancher, menuiseries) à
            limiter les entrées et sorties d'air non contrôlées. Ces infiltrations sont différentes de
            la ventilation, qui est, elle, volontaire et maîtrisée par des bouches et des entrées d'air.
            Un logement peu étanche subit des courants d'air, des parois froides et surconsomme du
            chauffage.
          </p>
          <p>
            Côté ordre de grandeur, les sources publiques varient : le gouvernement du Québec indique
            par exemple que les fuites d'air peuvent représenter jusqu'à 25 % des pertes de chaleur
            d'une maison peu étanche. Ce chiffre dépend fortement du bâti et du climat, il ne
            s'applique pas tel quel à tous les logements français ; seul un diagnostic permet de
            situer le vôtre.
          </p>

          <h2>2. Où se cachent les fuites d'air ?</h2>
          <ul>
            <li><strong>Menuiseries</strong> : joints usés des fenêtres et portes, coffres de volets roulants.</li>
            <li><strong>Combles et toiture</strong> : trappe d'accès non isolée, traversées de gaines et de conduits.</li>
            <li><strong>Jonctions</strong> : liaison mur/plancher, mur/toiture, tour des menuiseries.</li>
            <li><strong>Réseaux</strong> : prises électriques et boîtiers dans les cloisons, passages de tuyaux, goulottes.</li>
            <li><strong>Cheminées et conduits</strong> inutilisés, boîtiers d'éclairage encastrés.</li>
          </ul>

          <h2>3. Comment repérer les fuites ?</h2>
          <h3>Les repères du quotidien</h3>
          <p>
            Courants d'air près des fenêtres, sifflements par temps de vent, sensation de paroi
            froide, poussières ou traces noires autour des joints : ces signes orientent un premier
            examen. Un bâton d'encens approché des jonctions, par temps froid et venteux, montre le
            sens du flux d'air.
          </p>
          <h3>Le test d'infiltrométrie (porte soufflante)</h3>
          <p>
            Un professionnel installe un ventilateur dans l'encadrement d'une porte et met le
            logement en dépression pour mesurer le débit de fuite, puis localiser les défauts. L'ADEME
            recommande de réaliser un bilan d'étanchéité à l'air avant des travaux d'isolation, et ce
            test peut être renouvelé en cours ou en fin de chantier pour vérifier la qualité de la
            mise en œuvre. Pour compléter, notre article sur la{' '}
            <Link to="/blog/thermographie-infrarouge-detection-deperditions-2026">thermographie infrarouge</Link>{' '}
            explique comment visualiser les déperditions.
          </p>

          <h2>4. Comment traiter les fuites ?</h2>
          <ul>
            <li>
              <strong>Gestes simples</strong> : joints de fenêtres et de portes, bas de porte,
              calfeutrement des traversées avec mastic ou mousse adaptés, isolation de la trappe de combles.
            </li>
            <li>
              <strong>Travaux d'isolation</strong> : membrane d'étanchéité continue (frein-vapeur ou
              pare-vapeur) posée côté intérieur, rubans adhésifs aux raccords, traitement soigné
              des jonctions. La qualité de pose compte autant que le choix de l'isolant.
            </li>
            <li>
              <strong>Menuiseries</strong> : un remplacement bien posé, avec joints périphériques,
              améliore nettement l'étanchéité : voir notre{' '}
              <Link to="/blog/triple-vitrage-double-vitrage-guide-2026">guide du double et triple vitrage</Link>.
            </li>
          </ul>
          <p>
            Pour l'ordre des opérations (isolation, ventilation, chauffage), consultez notre article
            sur l'<Link to="/blog/ordre-travaux-renovation-energetique-2026">ordre des travaux de rénovation énergétique</Link>{' '}
            et notre guide de l'<Link to="/blog/isolation-combles-perdus-2026">isolation des combles perdus</Link>.
          </p>

          <h2>5. Étanche ne veut pas dire sans ventilation</h2>
          <p>
            Plus un logement est étanche, plus la ventilation devient indispensable : sans
            renouvellement d'air, l'humidité et les polluants intérieurs s'accumulent et favorisent
            moisissures et mauvaise qualité de l'air. L'ADEME rappelle que ces travaux doivent
            s'accompagner d'un système de ventilation efficace. Ne bouchez jamais les entrées d'air
            ni les grilles d'aération. Selon le logement, une VMC simple flux hygroréglable ou une{' '}
            <Link to="/blog/vmc-double-flux-aides-2026">VMC double flux</Link> peut être adaptée ;
            sur l'humidité, lisez notre article sur les{' '}
            <Link to="/blog/humidite-moisissures-logement-causes-solutions-2026">causes et solutions</Link>.
          </p>

          <h2>6. Quelles aides pour ces travaux ?</h2>
          <p>
            Le traitement de l'étanchéité n'est pas une aide en soi : il se finance avec les travaux
            qui l'accompagnent (isolation, menuiseries, ventilation), dans le cadre des dispositifs
            en vigueur (CEE, éco-PTZ, rénovation d'ampleur). Les règles évoluent en 2027, notamment
            pour MaPrimeRénov' : vérifiez les conditions à jour avant de signer un devis, ou
            utilisez le <a href="/#simulator">simulateur RenoHab</a>. Faites aussi figurer
            l'étanchéité à l'air dans le descriptif des travaux demandé à l'entreprise RGE.
          </p>

          <h2>7. À retenir</h2>
          <ol>
            <li>Les fuites d'air coûtent du confort et du chauffage, même avec de bons isolants.</li>
            <li>Un bilan d'étanchéité (porte soufflante) est recommandé avant d'isoler.</li>
            <li>Traitez d'abord les plus grosses fuites : trappe, jonctions, traversées, joints.</li>
            <li>Ne sacrifiez jamais la ventilation : elle doit rester efficace.</li>
            <li>Mesurez de nouveau en fin de chantier pour contrôler le résultat.</li>
          </ol>
          <p>
            Vous envisagez une pompe à chaleur après l'isolation ? Découvrez notre page{' '}
            <Link to="/pompe-a-chaleur">pompe à chaleur</Link>, estimez votre étiquette avec le{' '}
            <Link to="/dpe-gratuit">DPE gratuit</Link> ou parcourez le <Link to="/blog">blog RenoHab</Link>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : ADEME (Agir pour la transition écologique, « Tout savoir sur l'étanchéité à
            l'air » et « Travaux d'étanchéité à l'air »), Gouvernement du Québec (détecter et
            colmater les fuites d'air), Quelle Énergie. Les chiffres cités sont des ordres de
            grandeur et ne remplacent pas un diagnostic de votre logement.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un projet d'isolation ou de rénovation ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            RenoHab, Accompagnateur Rénov' agréé, vous aide à définir les travaux utiles et à
            sécuriser vos aides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Découvrir la PAC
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
