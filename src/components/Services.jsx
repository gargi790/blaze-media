import "./Services.css";

const services = [
  {
    icon: "🌐",
    title: "Website Design",
    desc: "Beautiful, responsive websites designed to attract visitors and convert them into customers."
  },
  {
    icon: "💻",
    title: "Website Development",
    desc: "Fast, secure, and scalable websites built using modern technologies."
  },
  {
    icon: "📈",
    title: "SEO Optimization",
    desc: "Improve your search rankings and drive more organic traffic to your business."
  },
  {
    icon: "📱",
    title: "Digital Marketing",
    desc: "Strategic campaigns that increase visibility, engagement, and sales."
  },
  {
    icon: "🛒",
    title: "E-Commerce Solutions",
    desc: "Custom online stores designed to deliver a seamless shopping experience."
  },
  {
    icon: "🎨",
    title: "Brand Identity",
    desc: "Create a memorable brand with professional design and consistent messaging."
  }
];

const Services = () => {
  return (
    <section className="services" id="services">

      <div className="services-header">
        <span>OUR SERVICES</span>

        <h2>
          Smart Digital Solutions
          <br />
          For Modern Businesses
        </h2>

        <p>
          We help businesses grow through custom websites,
          branding, SEO, and digital marketing strategies
          tailored to their goals.
        </p>
      </div>

      <div className="services-grid">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

            <a href="#contact">
              Learn More →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;