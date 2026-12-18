import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import "../styles/components/_projectProgress.scss";

const ProjectProgress = ({ value }) => {
  const { t } = useTranslation("projectCard");
  const progress = Math.min(100, Math.max(0, value));

  return (
    <div className="project-progress">
      <div className="project-progress__label">
        <span>{t("progressLabel")}</span>
        <strong>{progress} %</strong>
      </div>
      <progress max={100} value={progress} aria-label={t("progressLabel")}>
        {progress} %
      </progress>
    </div>
  );
};

ProjectProgress.propTypes = {
  value: PropTypes.number.isRequired,
};

export default ProjectProgress;
