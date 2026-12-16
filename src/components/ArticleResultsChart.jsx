import { useEffect, useRef } from "react";
import "../styles/components/_articleResultsChart.scss";

const ProgressBar = ({ label, display, value, maxValue, valueText }) => {
  const boundedValue = Math.min(Math.max(value, 0), maxValue);
  const width = maxValue > 0 ? (boundedValue / maxValue) * 100 : 0;

  return (
    <div className="article-results-chart__row">
      <div className="article-results-chart__row-label">
        <span>{label}</span>
        <strong>{display}</strong>
      </div>
      <div
        className="article-results-chart__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={maxValue}
        aria-valuenow={boundedValue}
        aria-valuetext={valueText || display}
      >
        <span className="article-results-chart__fill" style={{ "--bar-width": `${width}%` }} />
      </div>
    </div>
  );
};

const ArticleResultsChart = ({ data }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      chart.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        chart.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="article-results-chart" ref={chartRef} aria-labelledby="article-results-title">
      <figcaption className="article-results-chart__caption">
        <span className="article-results-chart__eyebrow">{data.eyebrow}</span>
        <h3 id="article-results-title">{data.title}</h3>
        <p>{data.summary}</p>
      </figcaption>

      <div className="article-results-chart__metrics">
        {data.metrics.map((metric) => (
          <section className={`article-results-chart__metric article-results-chart__metric--${metric.id}`} key={metric.id}>
            <h4>{metric.title}</h4>
            <ProgressBar
              label={metric.beforeLabel}
              display={metric.beforeDisplay}
              value={metric.beforeValue}
              maxValue={metric.maxValue}
              valueText={metric.beforeValueText}
            />
            <ProgressBar
              label={metric.afterLabel}
              display={metric.afterDisplay}
              value={metric.afterValue}
              maxValue={metric.maxValue}
              valueText={metric.afterValueText}
            />
            <div className="article-results-chart__scale">{metric.scale}</div>
            {metric.scaleNote && <p className="article-results-chart__note">{metric.scaleNote}</p>}
          </section>
        ))}

        <section className="article-results-chart__metric article-results-chart__cost">
          <div>
            <h4>{data.cost.title}</h4>
            <ProgressBar
              label={data.cost.label}
              display={data.cost.display}
              value={data.cost.value}
              maxValue={data.cost.maxValue}
              valueText={data.cost.display}
            />
            <div className="article-results-chart__scale">{data.cost.scale}</div>
          </div>
          <div className="article-results-chart__issues">
            <h4>{data.issuesTitle}</h4>
            <ul>
              {data.eliminatedIssues.map((issue) => <li key={issue}>{issue}</li>)}
            </ul>
          </div>
        </section>
      </div>

      <p className="article-results-chart__source">{data.sourceNote}</p>
    </figure>
  );
};

export default ArticleResultsChart;
