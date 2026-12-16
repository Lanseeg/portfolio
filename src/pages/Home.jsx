// src/pages/Home.jsx
import "../styles/pages/_home.scss";
import Presentation from '../components/Presentation';
import Projects from "../components/Projects";
import ArticlesPreview from "../components/ArticlesPreview";

const Home = () => {
  return (
    <div className="home">
      <Presentation />
      <ArticlesPreview />
      <Projects />
    </div>
  );
};

export default Home;
