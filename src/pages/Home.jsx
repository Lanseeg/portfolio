// src/pages/Home.jsx
import "../styles/pages/_home.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faUserTie } from "@fortawesome/free-solid-svg-icons";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Presentation from '../components/Presentation';
import Projects from "../components/Projects";
import ArticlesPreview from "../components/ArticlesPreview";

const Home = () => {
  const { t } = useTranslation("about");
  const reduceMotion = useReducedMotion();

  return (
    <div className="home">
      <Presentation />
      <motion.section
        className="home-about"
        aria-labelledby="home-about-title"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
      >
        <div className="home-about__inner">
          <span className="home-about__icon" aria-hidden="true">
            <FontAwesomeIcon icon={faUserTie} />
          </span>
          <div className="home-about__copy">
            <h2 id="home-about-title">{t("homeTeaserTitle")}</h2>
            <p>{t("homeTeaserText")}</p>
          </div>
          <Link className="home-about__link" to="/about">
            <span>{t("homeTeaserLink")}</span>
            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </Link>
        </div>
      </motion.section>
      <ArticlesPreview />
      <Projects />
    </div>
  );
};

export default Home;
