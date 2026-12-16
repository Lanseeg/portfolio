import { useTranslation } from "react-i18next";
import { faLaptopCode } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import Collapse from "./Collapse";
import Skills from "./Skills";

const SkillsAccordion = () => {
  const { t: tSkills } = useTranslation("skills");
  const { t: tAbout } = useTranslation("about");

  return (
    <div className="about__skills-accordion">
      <motion.section
        className="education skills-accordion"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2>{tSkills("title")}</h2>
        <div className="education__list">
          <Collapse
            icon={faLaptopCode}
            title={tAbout("skillsPrompt")}
            subtitle={tSkills("description")}
            maxHeight={2400}
          >
            <Skills showHeading={false} showDescription={false} />
          </Collapse>
        </div>
      </motion.section>
    </div>
  );
};

export default SkillsAccordion;
