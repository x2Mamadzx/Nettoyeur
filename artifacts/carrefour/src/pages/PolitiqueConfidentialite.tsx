import { Link } from "wouter";
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";

export default function PolitiqueConfidentialite() {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#0D0D0D]/06 px-6 py-3 flex items-center">
        <Link href="/">
          <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-12 w-auto object-contain cursor-pointer" />
        </Link>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-3xl mx-auto">
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 300, color: "#0D0D0D", marginBottom: "0.5rem" }}>
          Politique de confidentialité
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(13,13,13,0.4)", letterSpacing: "0.08em", marginBottom: "3rem" }}>
          Dernière mise à jour : {new Date().toLocaleDateString("fr-CA", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div style={{ fontFamily: "'Inter', sans-serif", color: "#0D0D0D", lineHeight: 1.85 }} className="space-y-10">

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              1. Qui sommes-nous ?
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)" }}>
              Nettoyeur du Carrefour est un commerce de nettoyage à sec et de traitement de vêtements situé à Saint-Georges-de-Beauce (Québec). Nous sommes responsables du traitement des renseignements personnels recueillis via ce site Web.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              2. Renseignements collectés
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", marginBottom: "0.75rem" }}>
              Lorsque vous soumettez une demande de soumission via notre formulaire en ligne, nous recueillons uniquement les renseignements nécessaires à son traitement :
            </p>
            <ul style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", paddingLeft: "1.25rem", listStyleType: "disc" }} className="space-y-1">
              <li>Prénom et nom</li>
              <li>Nom de l'entreprise (si applicable)</li>
              <li>Adresse courriel</li>
              <li>Numéro de téléphone</li>
              <li>Description des articles ou services demandés</li>
              <li>Notes ou commentaires supplémentaires</li>
            </ul>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", marginTop: "0.75rem" }}>
              Aucune information de paiement n'est collectée par ce formulaire.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              3. Finalité du traitement
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)" }}>
              Les renseignements recueillis sont utilisés exclusivement pour :
            </p>
            <ul style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", paddingLeft: "1.25rem", listStyleType: "disc", marginTop: "0.5rem" }} className="space-y-1">
              <li>Préparer et vous transmettre une soumission personnalisée</li>
              <li>Vous contacter pour toute question relative à votre demande</li>
              <li>Assurer le suivi de votre dossier client</li>
            </ul>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", marginTop: "0.75rem" }}>
              Nous ne vendons, ne louons et ne partageons pas vos renseignements personnels avec des tiers à des fins commerciales.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              4. Conservation des données
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)" }}>
              Vos renseignements sont conservés aussi longtemps que nécessaire pour traiter votre demande et assurer le service, soit généralement une période maximale de 24 mois à compter de votre dernière interaction. À l'expiration de ce délai, vos données sont supprimées de façon sécuritaire.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              5. Sécurité
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)" }}>
              Nous prenons des mesures raisonnables pour protéger vos renseignements personnels contre tout accès non autorisé, divulgation, altération ou destruction. L'accès à ces informations est limité aux seules personnes qui en ont besoin pour traiter votre demande.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              6. Vos droits
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", marginBottom: "0.5rem" }}>
              Conformément à la <em>Loi 25</em> (Loi modernisant des dispositions législatives en matière de protection des renseignements personnels, Québec), vous disposez des droits suivants :
            </p>
            <ul style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", paddingLeft: "1.25rem", listStyleType: "disc" }} className="space-y-1">
              <li><strong>Accès</strong> — obtenir une copie des renseignements que nous détenons sur vous</li>
              <li><strong>Rectification</strong> — faire corriger toute information inexacte ou incomplète</li>
              <li><strong>Suppression</strong> — demander l'effacement de vos données sous réserve des obligations légales</li>
              <li><strong>Retrait du consentement</strong> — retirer votre consentement à tout moment</li>
            </ul>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", marginTop: "0.75rem" }}>
              Pour exercer ces droits, contactez-nous à l'adresse indiquée ci-dessous.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem", color: "#0D0D0D" }}>
              7. Nous joindre
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)" }}>
              Pour toute question concernant cette politique ou l'utilisation de vos renseignements personnels, vous pouvez nous joindre :
            </p>
            <address style={{ fontSize: "14px", color: "rgba(13,13,13,0.7)", fontStyle: "normal", marginTop: "0.75rem", lineHeight: 2 }}>
              <strong>Nettoyeur du Carrefour</strong><br />
              Saint-Georges-de-Beauce, Québec<br />
              <a href="/nous-joindre" style={{ color: "#B8924A", textDecoration: "none" }}>Via notre formulaire de contact</a>
            </address>
          </section>

        </div>

        <div style={{ marginTop: "3.5rem", paddingTop: "2rem", borderTop: "1px solid rgba(13,13,13,0.08)" }}>
          <Link href="/">
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B8924A", cursor: "pointer" }}>
              ← Retour à l'accueil
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
