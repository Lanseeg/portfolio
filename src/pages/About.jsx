import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faServer,
  faMicrochip,
  faGlobe,
  faPlane,
  faDiagramProject,
  faCode,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import Modal from "../components/Modal";
import ContactForm from "../components/ContactForm";
import useModal from "../hooks/useModal";
import "../styles/pages/_about.scss";

const themes = [
  { icon: faDiagramProject, label: "procurement" },
  { icon: faPlane, label: "aerospace" },
  { icon: faServer, label: "development" },
  { icon: faMicrochip, label: "electronics" },
  { icon: faGlobe, label: "internationalTrade" },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const About = () => {
  const { t } = useTranslation("about");
  const reduceMotion = useReducedMotion();
  const { isModalOpen, openModal, closeModal } = useModal();
  const onScroll = {
    variants: reveal,
    initial: reduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.15 },
  };

  return (
    <div className="about">
      <section className="about__hero">
        <motion.div
          className="about__portrait"
          initial={reduceMotion ? false : { opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
        >
          <img
            src="/images/about/pg.webp"
            alt=""
            className="about__photo"
          />
          <p className="about__caption">{t("photoCaption")}</p>
        </motion.div>
        <div className="about__intro">
          <motion.h1
            className="about__title"
            initial={reduceMotion ? false : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
          >
            {t("title")}
          </motion.h1>
          <p>{t("presentation")}</p>
          <p>{t("digital")}</p>
          <ul className="about__themes">
            {themes.map(({ icon, label }, index) => (
              <motion.li
                key={label}
                className="about__theme"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.2 + index * 0.12 }}
              >
                <FontAwesomeIcon icon={icon} aria-hidden="true" />
                <span>{t(label)}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <motion.section className="about__panel" {...onScroll}>
        <h2>
          <FontAwesomeIcon icon={faCode} aria-hidden="true" />
          {t("siteTitle")}
        </h2>
        <p>{t("siteDescription")}</p>
      </motion.section>

      <motion.section className="about__panel" {...onScroll}>
        <h2>{t("cvTitle")}</h2>
        <div className="about__cv">
          <a
            href="/images/about/CV-Pierre-Gourves-FR.pdf"
            download
            hrefLang="fr"
            className="about__button"
          >
            {t("downloadCV")} (FR)
          </a>
          <a
            href="/images/about/CV-Pierre-Gourves-EN.pdf"
            download
            hrefLang="en"
            className="about__button"
          >
            {t("downloadCV")} (EN)
          </a>
        </div>
      </motion.section>

      <motion.section className="about__panel about__contact" {...onScroll}>
        <h2>
          <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
          {t("contactTitle")}
        </h2>
        <p>{t("contactDescription")}</p>
        <button type="button" className="about__button" onClick={openModal} aria-haspopup="dialog">
          {t("contactButton")}
        </button>
      </motion.section>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ContactForm />
      </Modal>
    </div>
  );
};

export default About;
