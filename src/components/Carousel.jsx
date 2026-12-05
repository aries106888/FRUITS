import React from "react";

const Carousel = () => {
  return (
    <div
      id="fruitCarousel"
      className="carousel slide mb-4"
      data-bs-ride="carousel"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="2"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="3"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="4"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="5"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="6"></button>
        <button type="button" data-bs-target="#fruitCarousel" data-bs-slide-to="7"></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner" style={{ height: "480px" }}>
        <div className="carousel-item active h-100">
          <img
            src="/images/fruits/farm_mango.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Fresh Mangoes"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_pineapple.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Sweet Pineapples"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_strawberry.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Fresh Strawberries"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_citrus.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Fresh Citrus"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_dragonfruit.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Dragon Fruit"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_apple.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Green Apples"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_banana.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Sweet Bananas"
          />
        </div>

        <div className="carousel-item h-100">
          <img
            src="/images/fruits/farm_blueberry.jpg"
            className="d-block w-100 h-100"
            style={{ objectFit: "cover" }}
            alt="Fresh Blueberries"
          />
        </div>
      </div>

      {/* Previous Button */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#fruitCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* Next Button */}
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#fruitCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default Carousel;
