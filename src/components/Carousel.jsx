import React from "react";

const Carousel = () => {
  const slides = [
    {
      img: "/images/Mzee wa Juice_ Freshness in Every Sip.png",
      title: "Mzee wa Juice: Pure Vitality & Freshness",
      desc: "100% naturally extracted, cold-pressed tropical juices bursting with energizing vitamins and zero additives.",
      badge: "🔥 Freshness in Every Sip",
      tagline: "Signature Cold-Pressed Juices"
    },
    {
      img: "/images/fruits/farm_citrus.jpg",
      title: "Sun-Drenched Citrus & Radiant Lemons",
      desc: "Golden sunshine captured in tangy lemons, limes, and oranges loaded with intense immune-boosting Vitamin C.",
      badge: "🔥 Sun-Kissed Orchard Gold",
      tagline: "Immunity & Energy Boost"
    },
    {
      img: "/images/fruits/farm_dragonfruit.jpg",
      title: "Fiery Exotic Dragon Fruit (Pitaya)",
      desc: "Vibrant electric magenta fruit packed with super-antioxidants, fiber, and tropical freshness harvested straight from the farm.",
      badge: "🔥 Exotic Superfood Harvest",
      tagline: "Rare Tropical Delight"
    },
    {
      img: "/images/fruits/farm_strawberry.jpg",
      title: "Flame-Red Highland Strawberries",
      desc: "Juicy, aromatic sweet red berries handpicked daily from high-altitude climate-controlled greenhouses.",
      badge: "🔥 Sweet Highland Berries",
      tagline: "Handpicked Every Morning"
    },
    {
      img: "/images/fruits/farm_pineapple.jpg",
      title: "Golden Sweet Thika Pineapples",
      desc: "Sun-ripened tropical pineapples dripping with natural sweetness, harvested fresh from our fertile partner farms.",
      badge: "🔥 Pure Tropical Sweetness",
      tagline: "Straight From Thika Farms"
    },
  ];

  return (
    <div
      id="fruitWorldCarousel"
      className="carousel slide carousel-fade w-100 shadow overflow-hidden mb-4 position-relative"
      data-bs-ride="carousel"
      data-bs-interval="4000"
      style={{
        width: "100%",
        height: "560px",
        maxHeight: "75vh",
        borderBottom: "3px solid #ff4500",
      }}
    >
      {/* Fiery Indicators */}
      <div className="carousel-indicators mb-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            data-bs-target="#fruitWorldCarousel"
            data-bs-slide-to={idx}
            className={`carousel-fire-indicator ${idx === 0 ? "active" : ""}`}
            aria-current={idx === 0 ? "true" : undefined}
            aria-label={`Slide ${idx + 1}`}
          ></button>
        ))}
      </div>

      {/* Carousel Slides */}
      <div className="carousel-inner h-100">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`carousel-item h-100 ${idx === 0 ? "active" : ""}`}
            style={{ position: "relative" }}
          >
            {/* Slide Background Image */}
            <img
              src={slide.img}
              className="d-block w-100 h-100"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
              alt={slide.title}
            />
          </div>
        ))}
      </div>

      {/* Fiery Navigation Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#fruitWorldCarousel"
        data-bs-slide="prev"
        style={{ width: "6%" }}
      >
        <span
          className="carousel-control-prev-icon p-3 rounded-circle carousel-fire-nav-btn d-flex align-items-center justify-content-center"
          aria-hidden="true"
        ></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#fruitWorldCarousel"
        data-bs-slide="next"
        style={{ width: "6%" }}
      >
        <span
          className="carousel-control-next-icon p-3 rounded-circle carousel-fire-nav-btn d-flex align-items-center justify-content-center"
          aria-hidden="true"
        ></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;
