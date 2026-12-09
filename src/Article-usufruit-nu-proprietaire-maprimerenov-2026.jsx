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

const PUBLISHED = '2026-12-09';
const PATH = '/blog/usufruit-nu-proprietaire-maprimerenov-2026';

export default function ArticleUsufruitNuPropMPR2026() {
  useSeo({
    title: "Usufruit et nu-propriété : qui bénéficie de MaPrimeRénov' et des aides de rénovation en 2026 ? | RenoHab",
    description:
      "Logement démembré (usufruit/nue-propriété) : c'est l'usufruitier qui est éligible à MaPrimeRénov', pas le nu-propriétaire. Guide complet sur les droits, le revenu pris en compte et les autres aides disponibles en 2026.",
    path: PATH,
    image: '/blog/usufruit-nu-proprietaire-maprimerenov-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Usufruit et nu-propriété : qui bénéficie de MaPrimeRénov' et des aides de rénovation énergétique en 2026 ?",
      description:
        "Logement démembré (usufruit/nue-propriété) : c'est l'usufruitier qui est éligible à MaPrimeRénov', pas le nu-propriétaire. Guide complet sur les droits, le revenu pris en compte et les autres aides disponibles en 2026.",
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
      about: [
        'MaPrimeRénov',
        'Usufruit',
        'Nu-propriétaire',
        'Démembrement de propriété',
        'Rénovation énergétique',
        'Aides financières',
      ],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 9 décembre 2026 · Aides &amp; Fiscalité
          </p>

          <h1>
            Usufruit et nu-propriété : qui bénéficie de MaPrimeRénov' et des aides de rénovation
            énergétique en 2026 ?
          </h1>

          <img
            src="/blog/usufruit-nu-proprietaire-maprimerenov-2026.jpg"
            alt="Document notarial et DPE posés sur une table, illustrant le démembrement de propriété"
            className="w-full rounded-xl shadow-soft my-6"
            loading="lazy"
          />

          <p className="lead">
            Succession, donation anticipée, viager : le <strong>démembrement de propriété</strong>{' '}
            — c'est-à-dire la séparation entre l'usufruit et la nue-propriété — concerne des
            millions de logements en France. Lorsque l'on envisage des travaux de rénovation
            énergétique, une question se pose immédiatement : <em>qui</em> peut demander{' '}
            <strong>MaPrimeRénov'</strong>, les <strong>primes CEE</strong> ou l'
            <strong>éco-PTZ</strong> — l'usufruitier ou le nu-propriétaire ? La réponse est claire,
            mais ses implications pratiques méritent d'être détaillées.
          </p>

          <h2>Rappel : usufruit, nue-propriété, pleine propriété</h2>
          <p>
            Le droit de propriété regroupe trois attributs : l'<em>usus</em> (droit d'utiliser le
            bien), le <em>fructus</em> (droit d'en percevoir les fruits, par exemple les loyers) et
            l'<em>abusus</em> (droit de vendre ou de modifier le bien). Quand la propriété est{' '}
            <strong>démembrée</strong> :
          </p>
          <ul>
            <li>
              <strong>L'usufruitier</strong> conserve l'<em>usus</em> et le <em>fructus</em> : il
              peut habiter le logement ou le louer et en percevoir les loyers.
            </li>
            <li>
              <strong>Le nu-propriétaire</strong> détient l'<em>abusus</em> : il est propriétaire
              de la structure du bien, mais ne peut ni l'occuper ni le louer sans l'accord de
              l'usufruitier.
            </li>
          </ul>
          <p>
            Ce schéma est fréquent dans les familles françaises : un parent donne sa maison à ses
            enfants (nus-propriétaires) tout en conservant le droit d'y vivre jusqu'à son décès
            (usufruitier). Le viager occupé fonctionne selon le même principe.
          </p>

          <h2>MaPrimeRénov' : c'est l'usufruitier qui est éligible</h2>
          <p>
            Depuis le <strong>1er juillet 2021</strong>, les usufruitiers font partie des
            bénéficiaires reconnus de MaPrimeRénov'. L'Anah considère que l'usufruitier possède un{' '}
            <strong>droit réel immobilier</strong> lui conférant l'usage du logement — qu'il y
            réside à titre de résidence principale ou qu'il le mette en location.
          </p>
          <p>
            En revanche, <strong>le nu-propriétaire seul ne peut pas bénéficier de MaPrimeRénov'</strong>{' '}
            : n'ayant pas l'usage du bien, il ne remplit pas la condition de base du dispositif.
            Payer les travaux ou figurer sur un devis ne suffit pas à en faire un bénéficiaire.
          </p>

          <h3>Quel revenu est pris en compte ?</h3>
          <p>
            Pour déterminer la catégorie de ménage (très modeste, modeste, intermédiaire ou
            supérieur) et donc le <strong>taux d'aide applicable</strong>, c'est le{' '}
            <strong>revenu fiscal de référence (RFR) de l'usufruitier</strong> qui est utilisé —
            pas celui du nu-propriétaire. Si l'usufruitier est un parent retraité aux revenus
            modestes, cela peut ouvrir droit à des taux de subvention plus généreux que si l'on
            avait retenu les revenus des enfants (nus-propriétaires).
          </p>

          <h3>Résidence principale ou bien loué ?</h3>
          <p>
            L'usufruitier peut bénéficier de MaPrimeRénov' dans les deux cas :
          </p>
          <ul>
            <li>
              <strong>En tant qu'occupant</strong> (résidence principale de l'usufruitier) : accès
              complet au parcours accompagné (rénovation d'ampleur) et, jusqu'au 31 décembre 2026,
              au parcours par geste pour certains travaux.
            </li>
            <li>
              <strong>En tant que bailleur</strong> (l'usufruitier loue le logement) : accès à
              MaPrimeRénov' « propriétaire bailleur », avec des conditions spécifiques de mise en
              location après travaux.
            </li>
          </ul>

          <h2>Et le nu-propriétaire dans tout ça ?</h2>
          <p>
            Le droit civil (article 605 et 606 du Code civil) répartit les charges entre les deux
            parties :
          </p>
          <ul>
            <li>
              Les <strong>réparations d'entretien courantes</strong> incombent à l'<strong>usufruitier</strong>.
            </li>
            <li>
              Les <strong>grosses réparations</strong> (structure, toiture, murs porteurs…) sont à
              la charge du <strong>nu-propriétaire</strong>.
            </li>
          </ul>
          <p>
            En pratique, les deux parties peuvent s'entendre pour partager les coûts des travaux
            de rénovation énergétique — par exemple, le nu-propriétaire finance une partie des
            travaux d'isolation extérieure. Mais <strong>ce financement ne lui ouvre pas de droit à
            MaPrimeRénov'</strong> : seul l'usufruitier reste le demandeur légitime.
          </p>

          <h2>Les autres aides accessibles en situation de démembrement</h2>

          <h3>Primes CEE (Certificats d'économies d'énergie)</h3>
          <p>
            Les primes CEE sont plus souples : elles bénéficient à la personne qui commande et fait
            réaliser des travaux d'économies d'énergie. <strong>L'usufruitier peut y prétendre</strong>{' '}
            comme tout autre propriétaire ou locataire, via les offres des fournisseurs d'énergie ou
            leurs mandataires. Il peut cumuler CEE et MaPrimeRénov' (dans la limite des plafonds
            autorisés). Consultez notre guide sur le{' '}
            <a href="/blog/cee-2026-prime-energie-comment-en-profiter">
              fonctionnement des primes CEE en 2026
            </a>
            .
          </p>

          <h3>Éco-PTZ (prêt à taux zéro)</h3>
          <p>
            L'<a href="/blog/eco-ptz-2026-pret-taux-zero-renovation">éco-PTZ</a> est un prêt sans
            intérêts accordé aux propriétaires pour financer des travaux de rénovation énergétique.{' '}
            <strong>L'usufruitier</strong> peut y accéder, en tant que titulaire d'un droit réel sur
            le bien. Les banques peuvent aussi l'accorder au nu-propriétaire, qui reste le
            propriétaire juridique de la structure — à vérifier au cas par cas avec l'établissement
            prêteur. Dans tous les cas, les travaux doivent être réalisés par un artisan{' '}
            <strong>RGE</strong>.
          </p>

          <h3>TVA réduite à 5,5 %</h3>
          <p>
            La TVA à 5,5 % s'applique à toute personne qui commande des travaux de rénovation
            énergétique dans un logement achevé depuis plus de 2 ans. Elle est accessible tant à
            l'usufruitier qu'au nu-propriétaire, selon lequel des deux commande et règle les
            travaux. Aucune condition de revenus n'est requise.
          </p>

          <h3>Exonération de taxe foncière</h3>
          <p>
            En régime de démembrement, <strong>c'est l'usufruitier qui est redevable de la taxe
            foncière</strong>. Il peut donc bénéficier des exonérations temporaires de taxe foncière
            accordées par certaines communes après des travaux de rénovation énergétique.
          </p>

          <h2>Passoire thermique démembrée : qui doit agir ?</h2>
          <p>
            Si le logement est classé <strong>F ou G</strong> au{' '}
            <a href="/dpe-gratuit">DPE</a> et qu'il est mis en location, l'obligation légale de
            rénovation pèse sur <strong>celui qui est bailleur</strong> — c'est-à-dire
            l'usufruitier. Les interdictions de mise en location des passoires (G depuis 2025, F
            dès 2028) s'appliquent à lui directement. Il a donc tout intérêt à engager les travaux
            dès maintenant pour bénéficier des aides encore disponibles et pour éviter les
            sanctions.
          </p>
          <p>
            Si l'usufruitier n'a pas les moyens de financer seul les travaux, un accord amiable
            avec le nu-propriétaire est conseillé, éventuellement formalisé chez un notaire pour
            clarifier la répartition des charges et des économies réalisées.
          </p>

          <h2>Comment déposer un dossier en tant qu'usufruitier</h2>
          <ul>
            <li>
              Connectez-vous sur <strong>monprojet.anah.gouv.fr</strong> avec FranceConnect (votre
              avis d'imposition sera pré-rempli avec vos propres revenus).
            </li>
            <li>
              Faites établir les <strong>devis au nom de l'usufruitier</strong> (et non du
              nu-propriétaire ou de l'un des enfants).
            </li>
            <li>
              Fournissez votre avis d'imposition et les documents justifiant votre qualité
              d'usufruitier (acte notarié de donation, jugement de succession, etc.).
            </li>
            <li>
              Pour une <strong>rénovation d'ampleur</strong> (parcours accompagné), passez par un{' '}
              <a href="/blog/rendez-vous-france-renov-maprimerenov-2026">
                rendez-vous France Rénov'
              </a>{' '}
              ou contactez directement un Accompagnateur Rénov' agréé comme RenoHab.
            </li>
          </ul>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">
            Votre bien est démembré ? Faisons le point sur vos droits.
          </h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Usufruitier, nu-propriétaire ou indivisaire : RenoHab analyse votre situation et monte
            votre dossier MaPrimeRénov' et CEE pour maximiser vos aides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/dpe-gratuit"
              className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all"
            >
              Estimer mon DPE gratuitement
            </a>
            <a
              href="/simulateur"
              className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all"
            >
              Simuler mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
