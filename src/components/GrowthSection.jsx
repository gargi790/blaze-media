import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const features = [
  {
    icon: "ti-user-circle",
    title: "Built around you",
    desc: "Every build is shaped to how your business actually works — never forced into an off-the-shelf template.",
  },
  {
    icon: "ti-rocket",
    title: "AI-accelerated delivery",
    desc: "We harness the latest tech stacks to ship fast — without cutting corners — putting a polished product in front of your users sooner.",
  },
  {
    icon: "ti-trending-up",
    title: "Ready to scale",
    desc: "Clean architecture and proven platforms that keep performing as your traffic and catalogue grow.",
  },
  {
    icon: "ti-users",
    title: "Senior talent",
    desc: "Experienced designers and engineers on your project — extend your in-house team or hand us the lot.",
  },
  {
    icon: "ti-shield-check",
    title: "Built to last",
    desc: "Automated testing, code reviews, and ongoing support keep what we ship fast, secure, and reliable.",
  },
];

const stats = [
  { value: "+38%", label: "Conversion uplift" },
  { value: "2×", label: "Faster to market" },
  { value: "96%", label: "Client retention" },
];

export default function BlazeMediaSection() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    chartInstance.current = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels: ["Launch", "Q1", "Q2", "Q3", "Year 1"],
        datasets: [
          {
            data: [1, 1.3, 1.7, 2.2, 3.2],
            borderColor: "#6c63ff",
            backgroundColor: "rgba(108,99,255,0.12)",
            borderWidth: 2.5,
            pointBackgroundColor: "#6c63ff",
            pointBorderColor: "#131829",
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#1a1f3c",
            titleColor: "#ffffff",
            bodyColor: "#8b92b8",
            borderColor: "#252c4a",
            borderWidth: 1,
            padding: 10,
            callbacks: {
              label: (c) => "  " + c.parsed.y.toFixed(1) + "× revenue",
            },
          },
        },
        scales: {
          x: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: { color: "#8b92b8", font: { size: 11 } },
            border: { color: "transparent" },
          },
          y: {
            grid: { color: "rgba(255,255,255,0.04)" },
            ticks: {
              color: "#8b92b8",
              font: { size: 11 },
              callback: (v) => v.toFixed(1) + "×",
            },
            min: 0.5,
            max: 3.8,
            border: { color: "transparent" },
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
    };
  }, []);

  return (
    <>
      <style>{`
        .bm-section {
          background: #0d1120;
          border-radius: 24px;
          padding: 3.5rem 3rem;
          border: 1px solid #1e2540;
          max-width: 1100px;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .bm-header { text-align: center; margin-bottom: 3rem; }
        .bm-eyebrow {
          display: inline-block;
          background: #1a1f3c;
          color: #6c63ff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 18px;
          border-radius: 20px;
          margin-bottom: 1rem;
        }
        .bm-heading {
          font-size: 36px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 0.75rem;
          line-height: 1.2;
        }
        .bm-sub {
          font-size: 15px;
          color: #8b92b8;
          max-width: 560px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .bm-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .bm-chart-card {
          background: #131829;
          border-radius: 18px;
          padding: 1.75rem;
          border: 1px solid #1e2540;
          display: flex;
          flex-direction: column;
        }
        .bm-chart-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.25rem;
        }
        .bm-chart-label { font-size: 13px; color: #8b92b8; margin-bottom: 6px; }
        .bm-big-num { font-size: 48px; font-weight: 700; color: #6c63ff; line-height: 1; }
        .bm-trending {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: #1fd18a;
          background: #0d2e20;
          padding: 5px 12px;
          border-radius: 20px;
          white-space: nowrap;
        }
        .bm-canvas-wrap { position: relative; width: 100%; height: 160px; flex: 1; }
        .bm-stats-row {
          display: flex;
          border-top: 1px solid #1e2540;
          padding-top: 1.25rem;
          margin-top: 1.25rem;
        }
        .bm-stat { flex: 1; text-align: center; padding: 0 8px; border-right: 1px solid #1e2540; }
        .bm-stat:last-child { border-right: none; }
        .bm-stat-val { display: block; font-size: 20px; font-weight: 600; color: #ffffff; margin-bottom: 3px; }
        .bm-stat-lbl { font-size: 11px; color: #8b92b8; }
        .bm-features { display: flex; flex-direction: column; gap: 12px; }
        .bm-feature {
          background: #131829;
          border-radius: 14px;
          padding: 1rem 1.25rem;
          border: 1px solid #1e2540;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          transition: border-color 0.2s ease, background 0.2s ease;
          cursor: default;
        }
        .bm-feature:hover { border-color: #6c63ff; background: #161c35; }
        .bm-icon-wrap {
          width: 38px;
          height: 38px;
          min-width: 38px;
          border-radius: 10px;
          background: #1a1f3c;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bm-icon-wrap i { font-size: 19px; color: #6c63ff; }
        .bm-feat-title { font-size: 14px; font-weight: 600; color: #ffffff; margin: 0 0 4px; }
        .bm-feat-desc { font-size: 12.5px; color: #8b92b8; line-height: 1.55; margin: 0; }
        @media (max-width: 720px) {
          .bm-section { padding: 2rem 1.25rem; }
          .bm-grid { grid-template-columns: 1fr; }
          .bm-heading { font-size: 26px; }
        }
      `}</style>

      <section className="bm-section">
        <div className="bm-header">
          <span className="bm-eyebrow">What you get</span>
          <h2 className="bm-heading">Built for growth you can measure</h2>
          <p className="bm-sub">
            We combine creativity, strategy, and technology — here's the
            trajectory our clients see after launch.
          </p>
        </div>

        <div className="bm-grid">
          {/* Chart card */}
          <div className="bm-chart-card">
            <div className="bm-chart-top">
              <div>
                <p className="bm-chart-label">
                  Avg. revenue growth — client's first year
                </p>
                <p className="bm-big-num">3.2×</p>
              </div>
              <span className="bm-trending">
                <i className="ti ti-trending-up" aria-hidden="true" />
                Trending up
              </span>
            </div>

            <div className="bm-canvas-wrap">
              <canvas
                ref={chartRef}
                role="img"
                aria-label="Line chart showing client revenue growth from launch through Year 1, reaching 3.2x"
              >
                Revenue grows steadily from launch, reaching 3.2x by year one.
              </canvas>
            </div>

            <div className="bm-stats-row">
              {stats.map((s) => (
                <div className="bm-stat" key={s.label}>
                  <span className="bm-stat-val">{s.value}</span>
                  <span className="bm-stat-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="bm-features">
            {features.map((f) => (
              <div className="bm-feature" key={f.title}>
                <div className="bm-icon-wrap">
                  <i className={`ti ${f.icon}`} aria-hidden="true" />
                </div>
                <div>
                  <p className="bm-feat-title">{f.title}</p>
                  <p className="bm-feat-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
