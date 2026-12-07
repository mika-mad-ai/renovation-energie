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

const PUBLISHED = '2026-12-07';
const PATH = '/blog/sous-traitance-rge-facturation-2027';

export default function ArticleSousTraitanceRgeFact2027() {
  useSeo({
    title: "Sous-traitance RGE 2027 : c'est l'entreprise qui vous facture qui doit être qualifiée | RenoHab",
    description:
      "Dès le 1er janvier 2027, l'entreprise qui émet votre facture doit elle-même détenir la qualification RGE, même si elle sous-traite les travaux. Comprendre la nouvelle règle, vérifier votre artisan et sécuriser vos aides.",
    path: PATH,
    image: '/blog/sous-traitance-rge-facturation-2027.jpg',
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline:
        "Sous-traitance RGE au 1er janvier 2027 : vérifiez bien l'entreprise qui vous facture",
      description:
        "Dès le 1er janvier 2027, l'entreprise qui émet votre facture doit elle-même détenir la qualification RGE, même si elle sous-traite les travaux. Comprendre la nouvelle règle, vérifier votre artisan et sécuriser vos aides.",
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
      about: ['RGE', 'Sous-traitance', 'Rénovation énergétique', 'MaPrimeRénov', 'CEE'],
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <ArticleHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <article className="prose prose-lg prose-emerald max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-emerald-700 prose-a:font-semibold hover:prose-a:text-emerald-800">
          <p className="text-sm text-gray-500 !mb-2">
            Publié le 7 décembre 2026 · Travaux & artisans
          </p>

          <h1>Sous-traitance RGE au 1er janvier 2027 : vérifiez bien l'entreprise qui vous facture</h1>

          <img
            src="/blog/sous-traitance-rge-facturation-2027.jpg"
            alt="Artisan RGE réalisant des travaux d'isolation dans une maison individuelle"
            className="w-full rounded-xl my-6"
            loading="lazy"
          />

          <p className="lead">
            Depuis plusieurs années, certaines entreprises de rénovation pratiquaient le{' '}
            <em>« prêt de qualification »</em> : elles signaient et facturaient des chantiers aidés
            (MaPrimeRénov', CEE) sans être elles-mêmes certifiées RGE, en s'appuyant uniquement
            sur la qualification de leur sous-traitant. Cette pratique prend fin le{' '}
            <strong>1er janvier 2027</strong>. Voici ce que cela change concrètement pour vous.
          </p>

          <h2>Pourquoi le RGE est indispensable pour toucher vos aides</h2>
          <p>
            Pour bénéficier de <strong>MaPrimeRénov'</strong>, des primes{' '}
            <strong>Certificats d'Économies d'Énergie (CEE)</strong>, de la{' '}
            <strong>TVA à 5,5 %</strong> ou de l'<strong>éco-PTZ</strong>, vos travaux doivent
            obligatoirement être réalisés par une entreprise titulaire du label{' '}
            <strong>Reconnu Garant de l'Environnement (RGE)</strong>. Ce label est délivré par des
            organismes comme Qualibat, Qualit'EnR, QUALIFELEC ou Certibat et atteste d'une
            compétence technique en rénovation énergétique.
          </p>
          <p>
            En l'absence de qualification RGE chez l'entreprise qui facture, l'Anah peut rejeter
            votre dossier, voire demander le remboursement d'une aide déjà perçue. Les enjeux
            financiers sont donc réels — surtout pour une{' '}
            <a href="/pompe-a-chaleur">pompe à chaleur air/eau</a> ou une rénovation d'ampleur
            qui mobilise plusieurs milliers d'euros d'aides.
          </p>

          <h2>La faille que comblait le « prêt de qualification »</h2>
          <p>
            Jusqu'ici, le décret n° 2014-812 du 22 juillet 2014 imposait que{' '}
            <strong>l'entreprise réalisant les travaux</strong> soit RGE, sans préciser que
            l'entreprise émettant la facture devait l'être également. Des entreprises sans
            qualification pouvaient donc facturer un chantier en ayant confié l'exécution à un
            sous-traitant RGE, sans prendre elles-mêmes la peine d'obtenir leur label.
          </p>
          <p>
            Ce montage fragilisait les ménages qui, de bonne foi, avaient signé avec un commercial
            présentant les certifications de ses sous-traitants comme les siennes. En cas de
            contrôle, c'est le propriétaire qui risquait de perdre ses aides.
          </p>

          <h2>Ce que change le décret d'août 2026 au 1er janvier 2027</h2>
          <p>
            L'article 26 de la loi du 30 juin 2025, précisé par le décret n° 2026-774 du 12 août
            2026 modifiant le décret 2014-812, pose une règle simple :{' '}
            <strong>
              à compter du 1er janvier 2027, c'est l'entreprise dont le nom figure sur votre
              facture qui doit être qualifiée RGE pour les travaux concernés
            </strong>
            , indépendamment du sous-traitant qui exécute physiquement le chantier.
          </p>
          <p>
            Concrètement :
          </p>
          <ul>
            <li>
              Une entreprise générale qui sous-traite l'isolation à une équipe spécialisée doit
              désormais détenir elle-même la qualification RGE isolation.
            </li>
            <li>
              Un groupement ou une franchise qui facture centralement au nom de ses franchisés doit
              être qualifié pour chaque geste facturé.
            </li>
            <li>
              Les travaux réalisés à partir du 1er janvier 2027 sont concernés, même si le devis a
              été signé avant cette date.
            </li>
          </ul>

          <h2>La règle des deux niveaux de sous-traitance (déjà en vigueur depuis 2026)</h2>
          <p>
            Une première règle sur la sous-traitance est déjà entrée en vigueur le{' '}
            <strong>1er janvier 2026</strong> : la chaîne de sous-traitance est désormais limitée à{' '}
            <strong>deux niveaux</strong> sur un chantier aidé. L'entreprise titulaire du marché
            peut sous-traiter à un premier sous-traitant, qui peut lui-même sous-traiter une
            partie à un second, mais pas au-delà.
          </p>
          <p>
            Cette règle vise à améliorer la traçabilité des chantiers et à responsabiliser les
            donneurs d'ordre. Elle est distincte de la nouvelle obligation de qualification, mais
            les deux se cumulent à partir du 1er janvier 2027.
          </p>

          <h2>Comment vérifier la qualification RGE de votre entreprise</h2>
          <p>
            Avant de signer un devis, contrôlez systématiquement le statut RGE de l'entreprise
            qui va vous facturer :
          </p>
          <ul>
            <li>
              <strong>Annuaire FAIRE</strong> (faire.fr) : l'outil officiel du service public pour
              trouver un professionnel RGE par département et par type de travaux.
            </li>
            <li>
              <strong>Site du certificateur</strong> (qualibat.com, qualit-enr.fr, qualifelec.fr,
              certibat.fr) : chaque organisme dispose d'un moteur de recherche permettant de
              vérifier en temps réel la validité du label d'une entreprise.
            </li>
            <li>
              <strong>Demandez le certificat</strong> : un professionnel RGE peut vous remettre
              son attestation. Vérifiez que le domaine de certification correspond exactement aux
              travaux prévus (isolation, chauffage, ventilation…) et que la date d'expiration est
              postérieure à la date de réalisation des travaux.
            </li>
          </ul>
          <p>
            Si l'entreprise qui vous démarchera propose de faire réaliser les travaux par un
            sous-traitant RGE mais ne peut pas vous présenter sa propre certification, refusez le
            devis ou attendez qu'elle obtienne son label. La{' '}
            <a href="/dpe-gratuit">simulation de votre DPE</a> est également un bon point de
            départ pour identifier précisément les travaux prioritaires avant de solliciter des
            devis.
          </p>

          <h2>Que faire si vous avez déjà signé un devis avant le 31 décembre 2026 ?</h2>
          <p>
            La date qui compte est celle de <strong>réalisation des travaux</strong>, pas celle de
            signature du devis. Si votre chantier doit démarrer après le 1er janvier 2027,
            l'entreprise qui vous facture devra obligatoirement être RGE à ce moment-là.
          </p>
          <p>
            Si vous avez signé avec une entreprise qui sous-traitait jusqu'ici en utilisant le RGE
            de ses partenaires, contactez-la dès maintenant pour vérifier qu'elle a bien entamé
            sa démarche de certification. En cas de doute, vous pouvez demander une clause dans
            le contrat précisant que l'aide ne sera engagée qu'une fois la qualification obtenue,
            ou choisir de faire appel à un autre prestataire déjà certifié.
          </p>

          <h2>L'impact sur vos dossiers MaPrimeRénov' et CEE</h2>
          <p>
            L'Anah et les obligés CEE auront désormais la capacité de croiser les numéros SIRET
            des entreprises facturantes avec les bases de données RGE. Un dossier déposé avec une
            facture émise par une entreprise non qualifiée après le 1er janvier 2027 sera refusé,
            même si les travaux ont été physiquement réalisés par un sous-traitant RGE.
          </p>
          <p>
            Pour rappel, les aides cumulables sur un projet de rénovation incluent MaPrimeRénov',
            les primes CEE, l'éco-PTZ et la TVA à 5,5 % ; toutes sont conditionnées au même
            critère de qualification. Consultez notre{' '}
            <a href="/blog">guide complet des aides 2026-2027</a> pour connaître les montants
            actuellement disponibles selon votre profil.
          </p>

          <h2>En résumé : les points à vérifier avant de signer</h2>
          <ul>
            <li>
              <strong>L'entreprise qui émettra votre facture</strong> est-elle RGE pour les
              travaux prévus ? Vérifiez sur faire.fr ou auprès du certificateur.
            </li>
            <li>
              La certification est-elle valide <strong>à la date d'exécution des travaux</strong>{' '}
              (et non seulement à la signature du devis) ?
            </li>
            <li>
              La chaîne de sous-traitance <strong>ne dépasse-t-elle pas deux niveaux</strong> ?
            </li>
            <li>
              Le domaine de qualification couvre-t-il <strong>précisément le geste</strong>{' '}
              (isolation, PAC, VMC, menuiseries…) prévu dans votre chantier ?
            </li>
          </ul>
        </article>

        {/* CTA RenoHab */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 text-center shadow-card">
          <h2 className="text-2xl font-bold font-display mb-2">
            RenoHab sélectionne uniquement des artisans RGE qualifiés
          </h2>
          <p className="text-emerald-50 mb-6 max-w-xl mx-auto">
            En tant qu'Accompagnateur Rénov' agréé, RenoHab vérifie la qualification de chaque
            entreprise partenaire et monte votre dossier d'aides de A à Z — sans risque de refus
            lié à un problème de certification.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/dpe-gratuit"
              className="px-6 py-3 rounded-full bg-white text-emerald-700 font-semibold shadow-soft hover:shadow-glow transition-all"
            >
              Estimer mon DPE gratuit
            </a>
            <a
              href="/pompe-a-chaleur"
              className="px-6 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white/10 transition-all"
            >
              Étudier une pompe à chaleur
            </a>
          </div>
        </div>
      </main>

      <ArticleFooter />
    </div>
  );
}
