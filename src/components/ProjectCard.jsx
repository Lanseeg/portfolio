import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand } from "@fortawesome/free-solid-svg-icons";
import "../styles/components/_projectCard.scss";
import ProjectProgress from "./ProjectProgress";

const ProjectCard = ({ title, image, tags, progress, onButtonClick }) => {
  return (
    <div className="project-card" style={image ? { backgroundImage: `url(${image})` } : { backgroundColor: "#ccc" }}>
      <div className="project-card__content">
        <h3 className="project-card__title">{title}</h3>
        
        {tags && (
          <ul className="project-card__tags">
            {tags.map((tag, index) => (
              <li key={index} className="project-card__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
        {typeof progress === "number" && <ProjectProgress value={progress} />}
        <button
          className="project-card__icon-button"
          onClick={onButtonClick}
          aria-label="Details"
        >
          <FontAwesomeIcon icon={faExpand} />
        </button>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  progress: PropTypes.number,
  tags: PropTypes.arrayOf(PropTypes.string),
  onButtonClick: PropTypes.func.isRequired,
};

export default ProjectCard;
