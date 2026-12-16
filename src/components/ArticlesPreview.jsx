import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import articles from "../content/articles";
import "../styles/pages/_articles.scss";

const ArticleCard = ({ article, language, t }) => {
  const content = article.locales[language] ?? article.locales.en;

  return (
    <article className="articles__card">
      <time dateTime={article.date}>
        {new Intl.DateTimeFormat(language === "fr" || language === "br" ? "fr-FR" : "en-GB", { dateStyle: "long" }).format(new Date(article.date + "T12:00:00"))}
      </time>
      <h2><Link to={"/articles/" + article.slug}>{content.title}</Link></h2>
      <p>{content.excerpt}</p>
      <ul className="articles__tags" aria-label={t("tagLabel")}>
        {content.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <Link className="articles__read" to={"/articles/" + article.slug}>{t("readArticle")}</Link>
    </article>
  );
};

const ArticlesPreview = () => {
  const { t, i18n } = useTranslation("articles");
  const language = i18n.resolvedLanguage?.split("-")[0] || "fr";
  const featured = articles
    .filter((article) => article.featured)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <section className="article-preview">
      <div className="article-preview__heading">
        <div>
          <h2>{t("featuredTitle")}</h2>
          <p>{t("featuredDescription")}</p>
        </div>
        <Link className="article-preview__all" to="/articles">{t("allArticles")}</Link>
      </div>
      {featured.length ? (
        <div className="articles__grid">
          {featured.map((article) => <ArticleCard key={article.slug} article={article} language={language} t={t} />)}
        </div>
      ) : (
        <p className="articles__empty">{t("comingSoon")}</p>
      )}
    </section>
  );
};

export { ArticleCard };
export default ArticlesPreview;
