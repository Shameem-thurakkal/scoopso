import React from "react";
import Nav from "./Nav";
import "./CareerPage.css";
import favas from "../assets/Favas.jpg";
import moosakutty from "../assets/moosakutty.jpg";
import nishadh from "../assets/Nishadh UP.jpg";
import owner1 from "../assets/owner1.jpg";

const founders = [
  { name: "Favas", img: favas, position: "Director" },
  { name: "Moosakutty", img: moosakutty, position: "Managing Director" },
  { name: "Nishadh UP", img: nishadh, position: "Director" },
  { name: "Shaheer", img: owner1, position: "Director" },
];

const CareerPage = () => (
  <>
    <Nav />
    <div
      className="career-container"
      style={{
        minHeight: "100vh",
        backgroundImage: "linear-gradient(to right, #340069 0%, #dddbdbf0 60%)",
      }}
    >
      <section className="career-hero">
        <h1 className="scoophead">Scoop Up Your Dream Career</h1>
        <p className="believetag">
          Established in 2021, Scoopso Ice Creams has grown to become one of the
          most recognized and trusted ice cream brands in Kerala. Known for our
          wide range of premium ice creams and ice popsicles, each product is
          carefully crafted to delight every taste bud. With a strong focus on
          quality and customer satisfaction, we have introduced a franchise
          model that allows entrepreneurs to become a part of our ever-growing
          family.
          <br />
          <br />
          Through dedication and consistent hard work, we have successfully
          expanded to over 90 outlets across India. In 2024, we proudly marked a
          major milestone by entering the international market—beginning exports
          and launching our franchise operations in the UAE.
          <br />
          <br />
          To further extend our reach, we introduced a sub-brand named Halozi,
          focused on wholesale distribution and retail supply. Halozi caters to
          the growing demand for family pack ice creams, sip-ups, and kulfis,
          delivering Scoopso’s signature quality to a wider audience through
          local stores and vendors.
        </p>
      </section>

      <section
        className="directors-section"
        style={{ marginTop: 40, textAlign: "center" }}
      >
        <h2 className="meetp">Meet Our Directors</h2>

        <div
          className="directors-grid"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 32,
            justifyContent: "center",
            marginTop: 24,
          }}
        >
          {founders.map((founder, idx) => (
            <div
              className="director-card"
              key={idx}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                maxWidth: 200,
              }}
            >
              <img
                src={founder.img}
                alt={founder.name}
                className="director-photo"
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: "50%",
                  border: "3px solid #d7a221",
                  marginBottom: 12,
                }}
              />
              <span
                className="derectornamep"
                style={{
                  color: "#c78f1c",
                  fontSize: 17,
                  marginTop: 20,
                  fontWeight: 500,
                }}
              >
                {founder.name}
              </span>
              <span className="diorector" style={{ color: "black" }}>
                {founder.position}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  </>
);

export default CareerPage;
