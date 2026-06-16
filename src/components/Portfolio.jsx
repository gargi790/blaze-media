import "./Portfolio.css";

const projects = [
  {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
    category: "Web Design",
    title: "Corporate Business Website",
    desc: "Modern responsive website built to increase leads and improve user experience."
  },

  {
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200",
    category: "SEO & Marketing",
    title: "Digital Growth Campaign",
    desc: "Complete SEO strategy and marketing campaign to boost online visibility."
  },

  {
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200",
    category: "E-Commerce",
    title: "Online Store Development",
    desc: "Custom e-commerce solution with optimized shopping experience."
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio" id="portfolio">

      <div className="portfolio-header">

        <span>OUR WORK</span>

        <h2>
          Projects That Help
          <br />
          Businesses Grow
        </h2>

        <p>
          We design and develop websites that build trust,
          increase engagement, and generate more customers.
        </p>

      </div>

      <div className="portfolio-grid">

        {projects.map((item, index) => (
          <div className="project-card" key={index}>

            <div className="project-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="project-content">

              <small>{item.category}</small>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <a href="#contact">
                View Project →
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Portfolio;