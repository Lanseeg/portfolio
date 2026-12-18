import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/components/_project-details.scss";
import ProjectProgress from "./ProjectProgress";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const ProjectDetails = ({ project }) => {
  const { t } = useTranslation("projectCard");
  const links = [
    { href: project.demo, label: t("demoLink"), icon: faGlobe },
    {
      href: project.link,
      label: project.demo ? t("sourceLink") : "Open site",
      icon: project.demo ? faGithub : faGlobe,
    },
  ].filter(({ href }) => href);

  // Slider configuration
  const settings = {
    dots: true,
    infinite: (project.images?.length ?? 0) > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    swipe: true,
  };

  return (
    <div className="project-details">
      <h2 className="project-details__title">
        {t(`items.${project.id}.title`, project.title)}
      </h2>
      {links.length > 0 && (
        <div className="project-details__links">
          {links.map(({ href, label, icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-details__link"
            >
              <FontAwesomeIcon icon={icon} />
              {label}
            </a>
          ))}
        </div>
      )}
      {/* Tags display */}
      <div className="project-details__tags">
        {project.tags.map((tag, index) => (
          <span key={index} className="project-details__tag">
            {tag}
          </span>
        ))}
      </div>
      {typeof project.progress === "number" && <ProjectProgress value={project.progress} />}
      {/* Slider for images */}
      {project.images && project.images.length > 0 && (
        <div className="project-details__slider">
          <Slider {...settings}>
            {project.images.map((image, index) => (
              <div key={index} className="project-details__image-container">
                <img
                  src={image}
                  alt={t(
                    `items.${project.id}.images.${index}`,
                    `Project ${project.id} Image ${index + 1}`
                  )}
                  className="project-details__image"
                />
              </div>
            ))}
          </Slider>
        </div>
      )}
      <p className="project-details__description">
        {t(`items.${project.id}.description`, project.description)}
      </p>
    </div>
  );
};

ProjectDetails.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    description: PropTypes.string,
    progress: PropTypes.number,
    images: PropTypes.arrayOf(PropTypes.string),
    link: PropTypes.string,
    demo: PropTypes.string,
    onClose: PropTypes.func,
  }).isRequired,
};

export default ProjectDetails;
