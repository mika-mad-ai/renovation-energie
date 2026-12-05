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

const PUBLISHED = '2026-12-05';
const PATH = '/blog/loc-avantages-2026-2027-bailleur-impots';

export default function ArticleLocAvantages20262027() {
  useSeo({
    title: "Loc'Avantages 2026-2027 : réduire ses impôts jusqu'à 65 % en louant à loyer modéré | RenoHab",
    description:
      "Loc'Avantages permet aux propriétaires bailleurs de réduire leur impôt de 15 % à 65 % en louant sous convention Anah. Conditions, niveaux, lien avec la rénovation énergétique et démarches 2026.",
    path: PATH,
    image: '/blog/loc-avantages-2026-2027-bailleur-impots.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Loc'Avantages 2026-2027 : réduire ses impôts jusqu'à 65 % en louant à loyer modéré",
      description:
        "Loc'Avantages permet aux propriétaires bailleurs de réduire leur impôt de 15 % à 65 % en louant sous convention Anah. Conditions, niveaux, lien avec la rénovation énergétique et démarches 2026.",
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
      about: ["Loc'Avantages", 'Réduction d\'impôt bailleur', 'Convention Anah', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 5 déc. 2026 · Fiscalité
          </p>

          <h1>Loc'Avantages 2026-2027 : réduire ses impôts jusqu'à 65 % en louant à loyer modéré</h1>

          <img
            src="/blog/loc-avantages-2026-2027-bailleur-impots.jpg"
            alt="Propriétaire bailleur signataire d'une convention Anah Loc'Avantages devant une maison rénovée"
            className="rounded-2xl w-full object-cover max-h-80"
            loading="lazy"
          />

          <p className="lead">
            Loc'Avantages est l'un des dispositifs fiscaux les moins connus des propriétaires
            bailleurs — et pourtant l'un des plus puissants. En échange d'un loyer modéré et d'une
            convention signée avec l'Anah, vous pouvez déduire de votre impôt sur le revenu entre
            15 % et 65 % des loyers encaissés, prolongé jusqu'au 31 décembre 2027.
            Et pour y accéder, votre logement ne doit pas être une passoire thermique : c'est là
            qu'entre en jeu la rénovation énergétique.
          </p>

          <h2>Qu'est-ce que Loc'Avantages ?</h2>
          <p>
            Loc'Avantages (anciennement « Louer Abordable » ou « Cosse ») est un dispositif géré
            par l'Anah (Agence nationale de l'habitat). Il remplace depuis 2022 la réduction Cosse
            et s'applique aux baux conclus ou renouvelés à partir du 1er mars 2022. Le principe est
            simple : en vous engageant à louer votre logement <strong>en dessous du prix du
            marché</strong> sur au moins 6 ans, vous obtenez en contrepartie une réduction d'impôt
            sur les loyers bruts perçus.
          </p>
          <p>
            Le dispositif est prorogé jusqu'au <strong>31 décembre 2027</strong>, ce qui laisse du
            temps pour signer une convention, à condition de déposer son dossier avant cette échéance.
          </p>

          <h2>Les 3 niveaux de réduction d'impôt</h2>
          <p>
            Loc'Avantages distingue trois niveaux selon l'effort consenti sur le loyer, et chaque
            niveau peut être majoré si vous passez par un organisme d'intermédiation locative (OIL) :
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-emerald-50">
                  <th className="border border-emerald-200 px-3 py-2 text-left">Niveau</th>
                  <th className="border border-emerald-200 px-3 py-2 text-left">Loyer appliqué</th>
                  <th className="border border-emerald-200 px-3 py-2 text-left">Réduction sans OIL</th>
                  <th className="border border-emerald-200 px-3 py-2 text-left">Réduction avec OIL</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 px-3 py-2 font-semibold">Loc 1</td>
                  <td className="border border-gray-200 px-3 py-2">≈ 15 % sous le marché</td>
                  <td className="border border-gray-200 px-3 py-2">15 %</td>
                  <td className="border border-gray-200 px-3 py-2">20 %</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-3 py-2 font-semibold">Loc 2</td>
                  <td className="border border-gray-200 px-3 py-2">≈ 30 % sous le marché</td>
                  <td className="border border-gray-200 px-3 py-2">35 %</td>
                  <td className="border border-gray-200 px-3 py-2">40 %</td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-3 py-2 font-semibold">Loc 3</td>
                  <td className="border border-gray-200 px-3 py-2">≈ 45 % sous le marché</td>
                  <td className="border border-gray-200 px-3 py-2">—</td>
                  <td className="border border-gray-200 px-3 py-2 font-bold text-emerald-700">65 %</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            La réduction s'applique sur les loyers <strong>bruts annuels</strong> (charges non
            comprises). Elle est imputée directement sur l'impôt dû — et non sur le revenu
            imposable — ce qui en fait un avantage particulièrement puissant pour les contribuables
            fortement imposés.
          </p>

          <h3>Exemple chiffré</h3>
          <p>
            Un bailleur perçoit 10 000 € de loyers annuels et opte pour Loc 2 avec intermédiation
            (40 %). La réduction d'impôt est de <strong>4 000 €</strong> par an, soit 24 000 € sur
            la durée de la convention de 6 ans — à comparer à un manque à gagner locatif de
            3 000 €/an (30 % × 10 000 €).
          </p>

          <h2>Conditions d'éligibilité</h2>

          <h3>Pour le logement</h3>
          <ul>
            <li>Logement loué <strong>vide</strong> comme résidence principale du locataire.</li>
            <li>Situé en <strong>zone A, A bis, B1, B2 ou C</strong> (selon le zonage Anah).</li>
            <li>DPE classé <strong>A, B, C, D ou E</strong> : les logements classés <strong>F ou G sont exclus</strong>. C'est une condition ferme : un propriétaire d'une passoire thermique doit d'abord rénover avant de pouvoir bénéficier du dispositif.</li>
            <li>Aucun lien familial entre bailleur et locataire.</li>
          </ul>

          <h3>Pour le bailleur</h3>
          <ul>
            <li>Être soumis au <strong>régime réel</strong> d'imposition des revenus fonciers (incompatible avec le micro-foncier).</li>
            <li>Signer une <strong>convention avec l'Anah</strong> avant la mise en location ou lors du renouvellement du bail.</li>
            <li>Respecter les <strong>plafonds de loyer</strong> définis par zone géographique.</li>
          </ul>

          <h3>Pour le locataire</h3>
          <ul>
            <li>Ressources inférieures aux plafonds Anah (proches des plafonds PLS en Loc 1, PLI en Loc 2, PLUS en Loc 3).</li>
            <li>Ne pas être membre du foyer fiscal du bailleur.</li>
          </ul>

          <p>
            La réduction entre dans le <strong>plafond global des niches fiscales de 10 000 €</strong> par an et par foyer fiscal. L'excédent n'est ni reporté ni remboursé.
          </p>

          <h2>Le lien indispensable avec la rénovation énergétique</h2>
          <p>
            L'exclusion des logements classés F et G est un point central à ne pas sous-estimer.
            En France, plus de 3,5 millions de logements locatifs sont encore des passoires
            thermiques. Pour ces propriétaires, Loc'Avantages n'est accessible qu'<strong>après
            rénovation</strong>, ce qui crée un enchaînement vertueux :
          </p>
          <ol>
            <li>Réaliser un <a href="/dpe-gratuit">diagnostic DPE</a> ou un audit énergétique pour connaître la classe actuelle.</li>
            <li>Lancer des travaux (isolation, pompe à chaleur…) pour atteindre au minimum la classe E.</li>
            <li>Obtenir un nouveau DPE post-travaux.</li>
            <li>Signer la convention Anah et activer la réduction d'impôt.</li>
          </ol>
          <p>
            Les travaux eux-mêmes sont finançables par les CEE, l'éco-PTZ et, pour les passoires G
            et F, par MaPrimeRénov' (voir{' '}
            <a href="/blog">nos autres guides sur les aides 2026</a>). Une fois les logements classés
            F interdits à la location en 2028, les propriétaires qui auront anticipé pourront
            cumuler l'avantage locatif de Loc'Avantages avec la plus-value générée par la
            rénovation.
          </p>

          <h2>Peut-on cumuler Loc'Avantages avec d'autres avantages fiscaux ?</h2>
          <p>
            La question est légitime, surtout après les récentes publications sur le déficit foncier
            majoré à 21 400 €.
          </p>
          <ul>
            <li>
              <strong>Déficit foncier (21 400 €) :</strong> non cumulable avec Loc'Avantages sur
              les mêmes années. Les deux dispositifs obéissent à des logiques différentes — l'un
              réduit le revenu imposable, l'autre réduit directement l'impôt. Il faut choisir
              l'ordre d'application en fonction de votre situation fiscale.
            </li>
            <li>
              <strong>TVA à 5,5 % sur les travaux :</strong> cumulable. Vous pouvez faire réaliser
              vos travaux de rénovation à TVA réduite, puis signer la convention Loc'Avantages une
              fois les travaux achevés.
            </li>
            <li>
              <strong>CEE (primes énergie) :</strong> cumulables. Les primes CEE perçues lors de la
              rénovation ne remettent pas en cause le dispositif.
            </li>
            <li>
              <strong>Éco-PTZ :</strong> cumulable pour le financement des travaux.
            </li>
          </ul>

          <h2>Comment démarrer : les 4 étapes pratiques</h2>
          <ol>
            <li>
              <strong>Vérifier la classe DPE</strong> de votre logement. Si elle est F ou G,
              engager une <a href="/pompe-a-chaleur">rénovation énergétique</a> avant de faire la
              demande.
            </li>
            <li>
              <strong>Identifier le niveau Loc'Avantages</strong> (1, 2 ou 3) adapté à votre
              marché local et à votre fiscalité.
            </li>
            <li>
              <strong>Déposer un dossier de convention</strong> sur le portail France Rénov'
              (monespace.anah.gouv.fr) ou auprès de la délégation Anah de votre département.
            </li>
            <li>
              <strong>Déclarer les loyers</strong> en revenus fonciers au régime réel (formulaire
              2044) et indiquer la réduction en case appropriée de votre déclaration de revenus.
            </li>
          </ol>
          <p>
            L'Anah peut aussi accompagner les propriétaires souhaitant coupler la signature de la
            convention à des travaux de réhabilitation (conventionnement avec travaux), dans ce cas
            les subventions Anah sur les travaux sont également mobilisables.
          </p>

          <h2>À retenir</h2>
          <ul>
            <li>Loc'Avantages est prolongé jusqu'au <strong>31 décembre 2027</strong> : c'est le moment d'agir.</li>
            <li>Les passoires F et G en sont exclues — rénover d'abord ouvre simultanément la voie aux aides travaux et à la défiscalisation locative.</li>
            <li>Avec un OIL, la réduction peut atteindre <strong>65 %</strong> des loyers bruts, un avantage rarement égalé dans la fiscalité immobilière.</li>
            <li>Compatible avec TVA 5,5 %, CEE et éco-PTZ ; à arbitrer soigneusement face au déficit foncier.</li>
          </ul>
        </article>

        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Votre logement est classé F ou G ?</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Rénovez d'abord, défiscalisez ensuite. RenoHab, Accompagnateur Rénov' agréé, monte votre
            dossier d'aides et vous guide jusqu'à la convention Anah.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE gratuitement
            </a>
            <a href="/pompe-a-chaleur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Découvrir la pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
