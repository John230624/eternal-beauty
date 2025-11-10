import { motion } from "framer-motion";

export function MentionsLegalesPage() {
  return (
    <div className="bg-[#fdfcfb] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] bg-gradient-to-br from-[#e1746a]/5 via-white to-[#ff9d78]/5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-[#0c0c0c] mb-6">
            Mentions légales
          </h1>
          <p className="font-['Outfit',sans-serif] text-[18px] text-[#0c0c0c]/70">
            Informations légales sur notre clinique
          </p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-12"
        >
          {/* Éditeur du site */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Éditeur du site
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-2">
              <p>Clinique de Beauté Excellence</p>
              <p>Société par Actions Simplifiée au capital de 50 000€</p>
              <p>SIRET : 123 456 789 00012</p>
              <p>RCS Paris B 123 456 789</p>
              <p>Siège social : 123 Avenue des Champs-Élysées, 75008 Paris</p>
              <p>Téléphone : +33 1 23 45 67 89</p>
              <p>Email : contact@clinique-excellence.fr</p>
            </div>
          </div>

          {/* Directeur de publication */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Directeur de publication
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>Dr. Bakhouche, Directeur de la clinique</p>
            </div>
          </div>

          {/* Hébergeur */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Hébergeur du site
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed space-y-2">
              <p>Vercel Inc.</p>
              <p>440 N Barranca Ave #4133</p>
              <p>Covina, CA 91723</p>
              <p>États-Unis</p>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Propriété intellectuelle
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                L'ensemble de ce site relève de la législation française et
                internationale sur le droit d'auteur et la propriété
                intellectuelle. Tous les droits de reproduction sont réservés, y
                compris pour les documents téléchargeables et les
                représentations iconographiques et photographiques.
              </p>
              <p className="mt-4">
                La reproduction de tout ou partie de ce site sur un support
                électronique ou papier quel qu'il soit est formellement
                interdite sauf autorisation expresse du directeur de
                publication.
              </p>
            </div>
          </div>

          {/* Données personnelles */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Données personnelles
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Conformément à la loi « Informatique et Libertés » du 6 janvier
                1978 modifiée et au Règlement Général sur la Protection des
                Données (RGPD), vous disposez d'un droit d'accès, de
                rectification, de suppression et d'opposition aux données
                personnelles vous concernant.
              </p>
              <p className="mt-4">
                Pour exercer ce droit, merci de nous contacter à l'adresse :
                contact@clinique-excellence.fr
              </p>
            </div>
          </div>

          {/* Cookies */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Cookies
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>
                Ce site utilise des cookies pour améliorer l'expérience
                utilisateur et réaliser des statistiques de visite. En
                poursuivant votre navigation sur ce site, vous acceptez
                l'utilisation de cookies.
              </p>
            </div>
          </div>

          {/* Crédits */}
          <div>
            <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] text-[#0c0c0c] mb-6">
              Crédits
            </h2>
            <div className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c]/70 leading-relaxed">
              <p>Photographies : Unsplash</p>
              <p className="mt-2">
                Conception et développement : Clinique Excellence
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
