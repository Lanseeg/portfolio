import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import articles from "../content/articles";
import { ArticleCard } from "../components/ArticlesPreview";
import ArticleResultsChart from "../components/ArticleResultsChart";
import "../styles/pages/_articles.scss";

const getLocale = (article, language) => article.locales[language] ?? article.locales.en;

const Articles = () => {
  const { t, i18n } = useTranslation("articles");
  const language = i18n.resolvedLanguage?.split("-")[0] || "fr";
  const { slug } = useParams();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState("newest");
  const selectedArticle = slug ? articles.find((article) => article.slug === slug) : null;

  const tags = useMemo(() => [...new Set(articles.flatMap((article) =>
    getLocale(article, language).tags
  ))].sort((a, b) => a.localeCompare(b)), [language]);

  const filtered = useMemo(() => articles
    .filter((article) => {
      const content = getLocale(article, language);
      const searchable = [
        content.title,
        content.excerpt,
        ...content.content.map((block) => {
          if (block.type !== "resultsChart") return block.text ?? block.items?.join(" ") ?? "";
          const { data } = block;
          return [
            data.title,
            data.summary,
            data.cost?.display,
            data.issuesTitle,
            ...data.eliminatedIssues,
            ...data.metrics.flatMap((metric) => [metric.title, metric.beforeDisplay, metric.afterDisplay]),
          ].filter(Boolean).join(" ");
        }),
      ].join(" ").toLocaleLowerCase(language);
      return searchable.includes(query.trim().toLocaleLowerCase(language)) &&
        (!tag || content.tags.includes(tag));
    })
    .sort((a, b) => order === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)),
  [language, query, tag, order]);

  if (slug) {
    if (!selectedArticle) {
      return <main className="articles"><p>{t("notFound")}</p><Link to="/articles">{t("backToList")}</Link></main>;
    }
    const content = getLocale(selectedArticle, language);
    return (
      <main className="articles articles--detail">
        <Link className="articles__back" to="/articles">← {t("backToList")}</Link>
        <article className="articles__body">
          <time dateTime={selectedArticle.date}>
            {new Intl.DateTimeFormat(language === "fr" || language === "br" ? "fr-FR" : "en-GB", { dateStyle: "long" }).format(new Date(selectedArticle.date + "T12:00:00"))}
          </time>
          <h1>{content.title}</h1>
          <ul className="articles__tags" aria-label={t("tagLabel")}>
            {content.tags.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {content.content.map((block, index) => {
            if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
            if (block.type === "list") return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
            if (block.type === "resultsChart") return <ArticleResultsChart key={index} data={block.data} />;
            return <p key={index}>{block.text}</p>;
          })}
        </article>
      </main>
    );
  }

  return (
    <main className="articles">
      <header className="articles__header">
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </header>
      <form className="articles__filters" onSubmit={(event) => event.preventDefault()}>
        <label>
          {t("searchLabel")}
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPlaceholder")} />
        </label>
        <label>
          {t("tagLabel")}
          <select value={tag} onChange={(event) => setTag(event.target.value)}>
            <option value="">{t("allTags")}</option>
            {tags.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          {t("sortLabel")}
          <select value={order} onChange={(event) => setOrder(event.target.value)}>
            <option value="newest">{t("newest")}</option>
            <option value="oldest">{t("oldest")}</option>
          </select>
        </label>
      </form>
      {filtered.length ? (
        <div className="articles__grid">
          {filtered.map((article) => <ArticleCard key={article.slug} article={article} language={language} t={t} />)}
        </div>
      ) : (
        <p className="articles__empty">{articles.length ? t("noResults") : t("comingSoon")}</p>
      )}
    </main>
  );
};

export default Articles;
