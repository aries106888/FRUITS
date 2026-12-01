import React from "react";

const Videos = () => {
  const tutorials = [
    {
      id: "xzOf4-WaXzE",
      title: "Smart Farm Robotics & Precision Cultivation",
      videoTitle: "Tevel's Fruit-Picking Flying Autonomous Robots",
      description: "Discover how autonomous field robots weed, inspect soil health, and pick ripe fruit safely without bruising.",
      category: "AgriTech",
      youtubeUrl: "https://www.youtube.com/watch?v=xzOf4-WaXzE",
      duration: "10:24",
      instructor: "AgriTech Kenya"
    },
    {
      id: "txKW4sHrIrE",
      title: "Drip Irrigation in Fruit Orchards",
      videoTitle: "Drip Irrigation for Trees | Step-by-Step Beginner's Guide",
      description: "Learn how pressurized micro-irrigation saves 60% water while maximizing fruit yield for mangoes, passion fruit, and citrus.",
      category: "Water Conservation",
      youtubeUrl: "https://www.youtube.com/watch?v=txKW4sHrIrE",
      duration: "14:15",
      instructor: "Horticulture Kenya"
    },
    {
      id: "Z1ZYRbni1ME",
      title: "Grafting High-Yield Mangoes & Citrus Trees",
      videoTitle: "Exploring Grafting Technique: Cleft Grafting",
      description: "Step-by-step masterclass on cleft grafting techniques to produce disease-resistant, high-yield tropical fruit varieties.",
      category: "Orchard Management",
      youtubeUrl: "https://www.youtube.com/watch?v=Z1ZYRbni1ME",
      duration: "18:40",
      instructor: "Orchard Masterclass"
    },
    {
      id: "VjxKkm9khJk",
      title: "Organic Pest Protection for Tropical Fruits",
      videoTitle: "DIY Neem Oil & Garlic Spray Natural Garden Pesticide",
      description: "Natural organic sprays and fruit fly traps that keep your mangoes, guavas, and avocados chemical-free.",
      category: "Organic Farming",
      youtubeUrl: "https://www.youtube.com/watch?v=VjxKkm9khJk",
      duration: "12:05",
      instructor: "Organic Farming East Africa"
    },
    {
      id: "3uP5MTVu2-Y",
      title: "Cold-Pressed Fruit Juice Processing at Scale",
      videoTitle: "Inside a Juice Factory | How Cold Pressed Juice Is Made",
      description: "Commercial extraction, filtration, and hygienic bottling techniques for 100% natural fruit juices without additives.",
      category: "Juice Production",
      youtubeUrl: "https://www.youtube.com/watch?v=3uP5MTVu2-Y",
      duration: "16:30",
      instructor: "Beverage Processing Hub"
    },
    {
      id: "4e7kxHAm5dQ",
      title: "Greenhouse Strawberry & Berry Farming",
      videoTitle: "Strawberry Hydroponics - All You Need to Know",
      description: "Hydroponic vertical farming systems for strawberries and blueberries delivering sweet berries all year round.",
      category: "Berry Cultivation",
      youtubeUrl: "https://www.youtube.com/watch?v=4e7kxHAm5dQ",
      duration: "11:50",
      instructor: "Berry Agronomy Kenya"
    }
  ];

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <span className="badge bg-success px-3 py-2 rounded-pill fs-6 mb-2">
          Knowledge Hub
        </span>
        <h2 className="display-6 fw-bold text-success">Farming & Cultivation Tutorials</h2>
        <p className="text-muted col-lg-7 mx-auto">
          Explore video lessons and practical guides on modern fruit horticulture, smart robotics, and organic juice extraction. Watch directly via embedded YouTube players or on YouTube.
        </p>
      </div>

      {/* Video Cards Grid */}
      <div className="row g-4">
        {tutorials.map((item, idx) => (
          <div key={idx} className="col-lg-4 col-md-6">
            <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden tutorial-card d-flex flex-column">
              {/* Embedded YouTube Iframe Tag */}
              <div
                className="position-relative overflow-hidden w-100 bg-dark"
                style={{ height: "230px" }}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${item.id}`}
                  title={item.videoTitle || item.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-100 h-100 border-0"
                ></iframe>
              </div>

              {/* Card Body */}
              <div className="card-body p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge bg-warning text-dark fw-semibold">
                    {item.category}
                  </span>
                  <small className="text-muted">{item.instructor}</small>
                </div>

                <h5 className="fw-bold mb-2 text-dark">{item.title}</h5>
                <p className="text-muted small flex-grow-1">{item.description}</p>

                <div className="border-top pt-3 mt-2 d-flex justify-content-between align-items-center">
                  <span className="badge bg-light text-secondary border px-2 py-1 small">
                    ⏱ {item.duration}
                  </span>
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-danger btn-sm fw-bold d-flex align-items-center gap-2"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
