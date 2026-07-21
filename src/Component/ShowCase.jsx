import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ShowCase.css";

import crime1 from "../Assest/crime1.jpg";
import crime2 from "../Assest/crime2.jpg";
import crime3 from "../Assest/crime3.jpg";
import crime4 from "../Assest/crime4.jpg";
import crime5 from "../Assest/crime5.jpg";
import crime6 from "../Assest/crime6.jpg";
import crime7 from "../Assest/crime7.jpg";
import crime8 from "../Assest/crime8.jpg";
import crime9 from "../Assest/crime9.jpg";

import service1 from "../Assest/service1.jpg";
import service2 from "../Assest/service2.jpg";
import service3 from "../Assest/service3.jpg";
import service4 from "../Assest/service4.jpg";

import event1 from "../Assest/event1.jpg";
import event2 from "../Assest/event2.jpg";
import event3 from "../Assest/event3.jpg";
import event4 from "../Assest/event4.jpg";
import event5 from "../Assest/event5.jpg";
import event6 from "../Assest/event6.jpg";
import event7 from "../Assest/event7.jpg";
import event8 from "../Assest/event8.jpg";
import event9 from "../Assest/event9.jpg";
import event10 from "../Assest/event10.jpg";

import rank1 from "../Assest/rank1.jpg";
import rank2 from "../Assest/rank2.jpg";

const showcaseData = [
  {
    id: 1,
    title: "Crime Hotspot Analysis & Visitor Safety Alert System",
    subtitle: "Big Data Analytics",
    description:
      "A Big Data Analytics platform developed using Hadoop, Apache Spark, Hive, MapReduce, Docker, REST API and React for identifying crime hotspots and helping visitors stay safe through intelligent analytics.",
    technologies: [
      "Python",
      "React",
      "REST API",
      "Spark",
      "Hive",
      "Hadoop",
      "MapReduce",
      "Docker",
    ],
    images: [
      crime1,
      crime2,
      crime3,
      crime4,
      crime5,
      crime6,
      crime7,
      crime8,
      crime9,
    ],
  },

  {
    id: 2,
    title: "Location Based Pincode Service Finder",
    subtitle: "Location Intelligence",
    description:
      "An intelligent location-based platform helping users discover nearby hospitals, post office, police stations and other public services using PIN Codes.",
    technologies: ["Python", "Flask", "REST API"],
    images: [service1, service2, service3, service4],
  },

  {
    id: 3,
    title: "TESSERACT'26 Event Coordinator",
    subtitle: "Leadership Experience",
    description:
      "Successfully coordinated technical events, managed volunteers, organized participants and ensured smooth execution of TESSERACT'26.",
    technologies: [
      "Leadership",
      "Communication",
      "Team Work",
      "Management",
    ],
    images: [
      event1,
      event2,
      event3,
      event4,
      event5,
      event6,
      event7,
      event8,
      event9,
      event10,
    ],
  },

  {
    id: 4,
    title: "4th Rank Holder",
    subtitle: "Academic Achievement",
    description:
      "Secured 4th Rank in the M.Sc. Data Science program at VIT Chennai through consistent academic excellence.",
    technologies: ["Academic Excellence"],
    images: [rank1, rank2],
  },
];

function ShowCase() {
    const navigate = useNavigate();
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: !isMobile,
    pauseOnHover: true,
    adaptiveHeight: true,
  };

  return (
    <div className="showcase-container">
        <button
  onClick={() => navigate(-1)}
  style={{
    background: "linear-gradient(135deg, #00BCD4, #1976D2)",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "30px",
    cursor: "pointer",
    fontSize: isMobile ? "14px" : "16px",
    fontWeight: "600",
    marginBottom: "30px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    boxShadow: "0 8px 20px rgba(0,0,0,.3)",
    transition: "0.3s",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 12px 25px rgba(0,229,255,.35)";
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 8px 20px rgba(0,0,0,.3)";
  }}
>
  ← Back
</button>
      <h1 className="showcase-title">Portfolio Showcase</h1>

      <p className="showcase-subtitle">
        Projects • Leadership • Achievements
      </p>

      {showcaseData.map((item) => (
        <div className="showcase-card" key={item.id}>
          <Slider {...settings}>
            {item.images.map((img, index) => (
              <div key={index}>
                <img
                  src={img}
                  alt={item.title}
                  className="showcase-image"
                  style={{
                    height: isMobile
                      ? "220px"
                      : isTablet
                      ? "350px"
                      : "500px",
                  }}
                />
              </div>
            ))}
          </Slider>

          <div
            className="showcase-content"
            style={{
              padding: isMobile
                ? "18px"
                : isTablet
                ? "28px"
                : "35px",
            }}
          >
            <h2
              style={{
                fontSize: isMobile
                  ? "22px"
                  : isTablet
                  ? "28px"
                  : "34px",
              }}
            >
              {item.title}
            </h2>

            <h4
              style={{
                fontSize: isMobile ? "16px" : "20px",
              }}
            >
              {item.subtitle}
            </h4>

            <p
              style={{
                fontSize: isMobile
                  ? "14px"
                  : isTablet
                  ? "16px"
                  : "17px",
              }}
            >
              {item.description}
            </p>

            {item.technologies.length > 0 && (
              <>
                <h3 style={{ marginTop: "30px" }}>Technologies</h3>

                <div
                  className="tech-container"
                  style={{
                    gap: isMobile ? "8px" : "12px",
                  }}
                >
                  {item.technologies.map((tech) => (
                    <span
                      className="tech-badge"
                      key={tech}
                      style={{
                        padding: isMobile ? "6px 12px" : "10px 18px",
                        fontSize: isMobile ? "11px" : "14px",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ShowCase;