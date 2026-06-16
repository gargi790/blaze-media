import "./Testimonials.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";


const testimonials = [
  {
    name: "Mark Davies",
    company: "Local review",
    review:
      "Professional, responsive and genuinely talented developers. Our WooCommerce store has never run better.",
  },
  {
    name: "Amrik Singh Gill",
    company: "Founder & Director, Seecloud",
    review:
      "RV Technologies has consistently met or exceeded our expectations.",
  },
  {
    name: "Project Lead",
    company: "Boat Inspection Service",
    review:
      "We’re impressed by their ability to listen and work with us on result and budget.",
  },
  {
    name: "Daniel White",
    company: "Local review",
    review:
      "Quick turnaround, clean work and excellent communication throughout. Five stars without hesitation.",
  },
  {
    name: "John Tomlinson",
    company: "CEO, Equalizer Games Inc",
    review:
      "Their expertise, reliability, and excellent communication make them a top choice.",
  },
  {
    name: "Product Owner",
    company: "Hi Acta Limited",
    review:
      "We are happy about the deliverables and the way they communicate throughout.",
  },
  {
    name: "Laura Bennett",
    company: "Squarespace Landing Page",
    review:
      "Jyoti was responsive and really listened to my wants and needs. She did an excellent job. I look forward to working with her again.",
  },
  {
    name: "Thomas Wagner",
    company: "Squarespace Website Finalization",
    review:
      "Jyoti stepped into an existing Squarespace project and helped us quickly move the site toward completion. She was responsive, efficient, and easy to work with.",
  },
  {
    name: "Jonathan Ellis",
    company: "Senior Python Developer",
    review:
      "Amit has been an outstanding development partner on a complex backend project involving multiple containerized services and AI APIs.",
  },
  {
    name: "Michael Reardon",
    company: "Website Design",
    review:
      "Jyoti was very responsive to my changes and evolving needs throughout the project. Communication was clear, timely, and professional.",
  },
  {
    name: "Olivia Grant",
    company: "Squarespace Website Optimization",
    review:
      "Great work from start to finish!",
  },
  {
    name: "Karen Phillips",
    company: "Squarespace Blog + Tutorial",
    review:
      "Jyoti did an excellent job for us. She communicated promptly and clearly and her work is high quality. Highly recommended!",
  },
  {
    name: "Susan Albright",
    company: "Border States Teams Site",
    review:
      "Thank you for your help creating our Teams site. You stuck with the project to make sure it was successful and figured out the complexity of Microsoft!",
  },
  {
    name: "Patrick Ryan",
    company: "Squarespace Site Support",
    review:
      "I had a great experience working with Jyoti and will happily hire her again for future work.",
  },
  {
    name: "Natalie Brooks",
    company: "Shopify Homepage",
    review:
      "Anita is beyond talented. A true pleasure to work with!",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonial-header">
        <span>TESTIMONIALS</span>

        <h2>
          What Our
          <br />
          Clients Say
        </h2>

        <p>
          We believe long-term relationships are built on trust,
          transparency, and outstanding results.
        </p>
      </div>

      {/* SWIPER SLIDER */}
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={25}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation={true}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="testimonial-swiper"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>

              <p className="review">"{item.review}"</p>

              <div className="client">
                <div className="client-avatar">{item.name.charAt(0)}</div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.company}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;    