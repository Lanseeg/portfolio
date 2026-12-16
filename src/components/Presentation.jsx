import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../styles/components/_presentation.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faCirclePause, faCirclePlay, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Modal from "./Modal";
import ContactForm from "./ContactForm";
import useModal from "../hooks/useModal";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const slides = [
  { image: "/images/peran-dev-pic-5.jpg" },
  { image: "/images/peran-dev-pic-8.jpg" },
  { image: "/images/peran-dev-pic-3.jpg" },
];

const Presentation = () => {
  const { t } = useTranslation("presentation");
  const { isModalOpen, openModal, closeModal } = useModal();
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(Boolean(reduceMotion));

  useEffect(() => {
    if (isPaused || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, reduceMotion, slides.length]);

  const showSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section className="presentation" style={{ "--presentation-image": "url(" + slides[activeSlide].image + ")" }}>
      <div className="presentation__controls" role="group" aria-label={t("carouselControls")}>
        <button type="button" onClick={() => showSlide(-1)} aria-label={t("previous")}>
          <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
        </button>
        <div className="presentation__dots">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={index === activeSlide ? "is-active" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={t("goToSlide", { number: index + 1 })}
              aria-current={index === activeSlide ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" onClick={() => showSlide(1)} aria-label={t("next")}>
          <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="presentation__pause"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? t("play") : t("pause")}
        >
          <FontAwesomeIcon icon={isPaused ? faCirclePlay : faCirclePause} aria-hidden="true" />
        </button>
      </div>

      <motion.div
        className="presentation__text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>{t("title")}</h1>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={activeSlide}
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            {t("slides." + activeSlide + ".text")}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="presentation__buttons"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <a
          href="https://github.com/Lanseeg"
          target="_blank"
          rel="noopener noreferrer"
          className="button github-button"
        >
          <FontAwesomeIcon icon={faGithub} /> {t("github")}
        </a>
        <a
          href="https://www.linkedin.com/in/pierre-gourves/"
          target="_blank"
          rel="noopener noreferrer"
          className="button linkedin-button"
        >
          <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" /> {t("linkedin")}
        </a>
        <button className="button contact-button" onClick={openModal}>
          {t("contact")}
        </button>
      </motion.div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ContactForm />
      </Modal>
    </section>
  );
};

export default Presentation;
