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

const PUBLISHED = '2026-12-29';
const PATH = '/blog/reception-travaux-renovation-energetique-pv-reserves-garanties-2026';

export default function ArticleReceptionTravaux() {
  useSeo({
    title: "Réception des travaux de rénovation énergétique : PV, réserves et garanties, les bons réflexes avant de signer | RenoHab",
    description:
      "Réception de chantier après une rénovation énergétique : procès-verbal, réserves, garantie de parfait achèvement, retenue de garantie de 5 % et documents à exiger avant de payer le solde.",
    path: PATH,
    image: '/blog/reception-travaux-renovation-energetique-pv-reserves-garanties-2026.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Réception des travaux de rénovation énergétique : PV, réserves et garanties, les bons réflexes avant de signer",
      description:
        "Réception de chantier après une rénovation énergétique : procès-verbal, réserves, garantie de parfait achèvement, retenue de garantie de 5 % et documents à exiger avant de payer le solde.",
      image: 'https://renohab.fr/blog/reception-travaux-renovation-energetique-pv-reserves-garanties-2026.jpg',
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
      about: ['Réception des travaux', 'Garantie de parfait achèvement', 'Rénovation énergétique'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 29 décembre 2026 · Travaux
          </p>

          <h1>Réception des travaux de rénovation énergétique : PV, réserves et garanties, les bons réflexes avant de signer</h1>

          <img
            src="/blog/reception-travaux-renovation-energetique-pv-reserves-garanties-2026.jpg"
            alt="Propriétaire et artisan inspectant ensemble un chantier de rénovation terminé"
            className="rounded-2xl shadow-card w-full h-auto"
            loading="eager"
          />

          <p className="lead">
            Les travaux sont finis, l'artisan range ses outils et vous tend un papier à signer.
            Ce moment, la <strong>réception des travaux</strong>, est loin d'être une formalité :
            il fait démarrer vos garanties et conditionne souvent le paiement du solde. Voici
            comment l'aborder sereinement après une rénovation énergétique (pompe à chaleur,
            isolation, fenêtres, VMC…).
          </p>

          <h2>Qu'est-ce que la réception des travaux ?</h2>
          <p>
            La réception est l'acte par lequel vous, maître d'ouvrage, déclarez accepter les
            travaux, <strong>avec ou sans réserves</strong>. Elle est prévue à l'article 1792-6 du
            Code civil. Elle n'est pas rendue obligatoire pour tous les chantiers, mais elle est
            fortement recommandée : sans elle, le point de départ des garanties est incertain.
          </p>
          <p>
            Elle se concrétise en principe par un <strong>procès-verbal (PV) écrit, daté et signé
            des deux parties</strong>, à l'issue d'une visite du chantier en votre présence. De
            simples remarques orales ne suffisent pas.
          </p>

          <h2>Avant la visite : préparez-vous</h2>
          <ul>
            <li>Relisez le <strong>devis signé</strong> : marques, références, puissances, épaisseurs d'isolant (résistance thermique R), nombre de points traités.</li>
            <li>Prévoyez un moment avec une <strong>bonne lumière</strong> et du temps : une heure n'est pas un luxe pour une rénovation complète.</li>
            <li>Faites-vous accompagner si possible, par exemple par votre Accompagnateur Rénov' ou une personne de confiance.</li>
            <li>Munissez-vous d'un téléphone pour <strong>photographier</strong> chaque défaut.</li>
          </ul>

          <h2>Pendant la visite : que contrôler ?</h2>
          <h3>Conformité au devis</h3>
          <p>
            Comparez ce qui est installé avec ce qui a été commandé : modèle de pompe à chaleur,
            unité extérieure, ballon, épaisseur et nature de l'isolant, menuiseries, bouches de
            ventilation. Un écart doit être justifié par écrit, pas constaté après coup.
          </p>
          <h3>Finitions et propreté</h3>
          <p>
            Rayures, joints, peintures, calfeutrements, évacuation des déchets, remise en état
            des sols et des murs : tout défaut visible doit être consigné.
          </p>
          <h3>Fonctionnement des équipements</h3>
          <ul>
            <li>Chauffage : mise en service effective, démonstration des réglages (régulation, programmation, courbe de chauffe), absence de bruit ou de vibration anormale.</li>
            <li>Ventilation : bouches qui aspirent, débit perceptible, pas de sifflement.</li>
            <li>Menuiseries : ouverture et fermeture fluides, étanchéité des joints.</li>
          </ul>

          <h2>Sans réserve, avec réserves, ou refus : que choisir ?</h2>
          <ul>
            <li><strong>Sans réserve</strong> : tout est conforme. Attention, un défaut apparent non signalé à ce moment-là est en principe considéré comme accepté.</li>
            <li><strong>Avec réserves</strong> : vous acceptez les travaux mais listez les défauts à corriger. Pour chacun, notez la localisation, la nature du problème, joignez une photo et fixez un <strong>délai de levée</strong> dans le PV. La loi ne fixe pas de délai uniforme : à vous de l'inscrire.</li>
            <li><strong>Refus de réception</strong> : si les défauts rendent l'ouvrage inutilisable ou gravement non conforme, vous pouvez refuser de réceptionner, en motivant votre refus par écrit.</li>
          </ul>
          <p>
            Dans le doute, mieux vaut réceptionner <strong>avec réserves détaillées</strong> que
            signer à la va-vite sans réserve.
          </p>

          <h2>Ce que la réception déclenche : les garanties</h2>
          <ul>
            <li><strong>Garantie de parfait achèvement (1 an)</strong> : l'entreprise doit réparer les désordres mentionnés au PV, ainsi que ceux que vous lui signalez <em>par écrit</em> pendant l'année suivant la réception.</li>
            <li><strong>Garantie biennale (2 ans)</strong> : elle couvre les éléments d'équipement dissociables, comme certains équipements de chauffage ou de ventilation.</li>
            <li><strong>Garantie décennale (10 ans)</strong> : elle couvre les dommages qui compromettent la solidité de l'ouvrage ou le rendent impropre à sa destination. Nous détaillons son fonctionnement dans notre guide sur la <a href="/blog/garantie-decennale-renovation-energetique-2026">garantie décennale en rénovation énergétique</a>.</li>
          </ul>
          <p>
            Un désordre découvert après la réception doit être signalé à l'entreprise par 
            <strong>lettre recommandée avec accusé de réception</strong>, pour garder une preuve
            de la date et du contenu de votre demande.
          </p>

          <h2>Paiement du solde et retenue de garantie</h2>
          <p>
            Le contrat peut prévoir une <strong>retenue de garantie d'au plus 5 %</strong> du
            montant des travaux (loi du 16 juillet 1971). Elle sert à couvrir les réserves non
            levées et est en principe restituée à l'issue du délai de parfait achèvement, sauf
            opposition motivée. Vérifiez la clause exacte de votre contrat : les modalités de
            restitution y sont précisées.
          </p>
          <p>
            Ne réglez pas le solde tant que les points essentiels ne sont pas traités, et gardez
            en tête l'équilibre du contrat : un chantier réceptionné sans réserve ouvre
            normalement droit au paiement du solde.
          </p>

          <h2>Les documents à récupérer le jour J</h2>
          <ul>
            <li>Le <strong>PV de réception</strong> signé, avec la liste des réserves.</li>
            <li>La <strong>facture finale</strong>, conforme au devis, avec les mentions nécessaires aux aides (qualification RGE de l'entreprise, caractéristiques des équipements).</li>
            <li>Les <strong>notices, fiches techniques</strong> et certificats de garantie constructeur des équipements.</li>
            <li>L'<strong>attestation d'assurance décennale</strong> de l'entreprise.</li>
            <li>Les documents de <strong>mise en service</strong> et d'entretien pour une pompe à chaleur.</li>
          </ul>
          <p>
            Ces pièces vous serviront aussi pour vos aides ; si vous êtes accompagné, votre
            interlocuteur vous indiquera celles à transmettre pour le versement. Pour limiter les
            mauvaises surprises en amont, relisez notre guide pour 
            <a href="/blog/lire-comparer-devis-renovation-energetique-mentions-pieges-2026">lire et comparer un devis</a>.
          </p>

          <h2>Les erreurs à éviter</h2>
          <ul>
            <li>Signer un PV vierge ou « de principe » avant d'avoir inspecté le chantier.</li>
            <li>Se contenter d'un échange oral ou d'un SMS pour signaler un défaut.</li>
            <li>Oublier de dater le PV : la date fait partir toutes les garanties.</li>
            <li>Attendre la fin de l'année de garantie pour réclamer.</li>
          </ul>

          <h2>En résumé</h2>
          <p>
            Prenez le temps, comparez au devis, listez chaque défaut par écrit, conservez toutes
            les pièces, et notez la date de réception : c'est elle qui lance vos garanties. Pour
            un projet de pompe à chaleur, consultez notre page 
            <a href="/pompe-a-chaleur">pompe à chaleur</a> ; pour connaître la classe de votre
            logement avant travaux, utilisez l'<a href="/dpe-gratuit">estimation DPE gratuite</a>,
            et retrouvez nos autres conseils dans le <a href="/blog">blog RenoHab</a>.
          </p>
          <p className="text-sm text-gray-500">
            Sources : Code civil, art. 1792-6 ; loi n° 71-584 du 16 juillet 1971 (retenue de garantie) ;
            service-public.gouv.fr et guides de professionnels du bâtiment. Les clauses de votre
            contrat priment : en cas de litige, demandez conseil à un professionnel du droit.
          </p>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">Un projet de rénovation sécurisé de A à Z</h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            Audit, artisans RGE, dossier d'aides, suivi de chantier : RenoHab vous accompagne jusqu'à la réception.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/dpe-gratuit" className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all">
              Estimer mon DPE
            </a>
            <a href="/#simulateur" className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all">
              Simuler mes aides
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
