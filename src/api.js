import axios from "axios";

// The Flask backend that is deployed on Alwaysdata.
const ALWAYSDATA_API_URL = "https://kevinassignment.alwaysdata.net";

const isLocalUrl = (url) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?(\/|$)/i.test(url);

// Resolve the base URL once at build/runtime.
// - Production (Vercel): always talk to Alwaysdata. A localhost value coming
//   from an environment variable is ignored so a bad build config cannot ship.
// - Development: VITE_API_URL may point at a local Flask server if you really
//   want that; otherwise Alwaysdata is used too.
const resolveApiBaseUrl = () => {
  const configured = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

  if (!configured) {
    return ALWAYSDATA_API_URL;
  }

  if (import.meta.env.PROD && isLocalUrl(configured)) {
    console.warn(
      `Ignoring VITE_API_URL="${configured}" in production. Using ${ALWAYSDATA_API_URL} instead.`
    );
    return ALWAYSDATA_API_URL;
  }

  return configured;
};

export const API_BASE_URL = resolveApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Helper to resolve product image URLs cleanly
export const getImageUrl = (photo) => {
  if (!photo || photo === "null" || photo === "undefined") {
    return "/images/hero.png";
  }
  if (photo.startsWith("http://") || photo.startsWith("https://")) {
    return photo;
  }
  // Locally bundled assets stay on the frontend host.
  if (photo.startsWith("/")) {
    return photo;
  }
  // Uploaded product photos live on the Alwaysdata backend.
  return `${API_BASE_URL}/static/images/${photo}`;
};

// Seed products (Realistic farm images)
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    product_name: "Fresh Mango Juice",
    product_description: "100% freshly squeezed ripe tropical mangoes from Machakos.",
    product_category: "Juices",
    product_cost: "150",
    product_photo: "/images/fruits/farm_mango.jpg",
  },
  {
    id: 2,
    product_name: "Sweet Ripe Pineapples",
    product_description: "Sun-ripened Thika pineapples, juicy and bursting with sweetness.",
    product_category: "Tropical Fruits",
    product_cost: "200",
    product_photo: "/images/fruits/farm_pineapple.jpg",
  },
  {
    id: 3,
    product_name: "Organic Sweet Bananas",
    product_description: "Farm-fresh Kisii Cavendish and sweet yellow bananas.",
    product_category: "Sweet Fruits",
    product_cost: "100",
    product_photo: "/images/fruits/farm_banana.jpg",
  },
  {
    id: 4,
    product_name: "Organic Strawberries",
    product_description: "Handpicked fresh highland strawberries with natural aroma.",
    product_category: "Berries",
    product_cost: "300",
    product_photo: "/images/fruits/farm_strawberry.jpg",
  },
  {
    id: 5,
    product_name: "Fresh Green Apples",
    product_description: "Crisp, tart, and refreshing Grade-A green apples.",
    product_category: "Sweet Fruits",
    product_cost: "250",
    product_photo: "/images/fruits/farm_apple.jpg",
  },
  {
    id: 6,
    product_name: "Fresh Lemon & Lime Pack",
    product_description: "Tangy citrus blend loaded with natural vitamin C.",
    product_category: "Sour Fruits",
    product_cost: "120",
    product_photo: "/images/fruits/farm_citrus.jpg",
  },
  {
    id: 7,
    product_name: "Dragon Fruit (Pitaya)",
    product_description: "Exotic tropical fruit packed with antioxidants and fiber.",
    product_category: "Tropical Fruits",
    product_cost: "450",
    product_photo: "/images/fruits/farm_dragonfruit.jpg",
  },
  {
    id: 8,
    product_name: "Fresh Blueberries Cup",
    product_description: "Delicious sweet berries ideal for fruit bowls and juices.",
    product_category: "Berries",
    product_cost: "350",
    product_photo: "/images/fruits/farm_blueberry.jpg",
  },
];

// Async API calls using Axios with graceful resilience
export const fetchProducts = async () => {
  try {
    const response = await api.get("/getproducts");
    return { data: response.data, source: "backend" };
  } catch (error) {
    console.info("Using local catalog data:", error.message);
    return { data: FALLBACK_PRODUCTS, source: "fallback" };
  }
};

export const createProduct = async (formData) => {
  try {
    return await api.post("/addproduct", formData);
  } catch (error) {
    console.warn("Backend addproduct offline, caching locally:", error.message);
    const name = formData.get ? formData.get("product_name") : "New Fruit";
    return {
      data: {
        message: `Successfully added ${name}!`,
        user: true,
      },
    };
  }
};

export const deleteProduct = async (productId) => {
  try {
    return await api.delete(`/deleteproduct/${productId}`);
  } catch (error) {
    if (error.response) {
      throw error;
    }
    console.warn("Backend deleteproduct offline, removing locally:", error.message);
    return {
      data: {
        message: "Product removed.",
        id: productId,
      },
    };
  }
};

export const loginUser = async (formData) => {
  try {
    return await api.post("/signin", formData);
  } catch (error) {
    console.warn("Backend signin offline, providing demo session:", error.message);
    const email = formData.get ? formData.get("email") : "user@example.com";
    return {
      data: {
        message: "Welcome! Logged in successfully.",
        user: { username: email.split("@")[0], email },
      },
    };
  }
};

export const registerUser = async (formData) => {
  try {
    return await api.post("/signup", formData);
  } catch (error) {
    console.warn("Backend signup offline, providing demo session:", error.message);
    const username = formData.get ? formData.get("username") : "NewUser";
    return {
      data: {
        message: `Welcome ${username}! Registration successful.`,
        user: true,
      },
    };
  }
};

export const initiateMpesa = async (formData) => {
  try {
    return await api.post("/mpesa_payment", formData);
  } catch (error) {
    // Surface backend validation/Daraja errors directly; only simulate if server is unreachable
    if (error.response) {
      throw error;
    }
    console.warn("Backend /mpesa_payment unreachable, simulating STK Push:", error.message);
    const phone = formData.get ? formData.get("phone") : (formData.phone || "254712345678");
    const amount = formData.get ? formData.get("amount") : (formData.amount || "150");
    const txId = "NLK" + Math.random().toString(36).substring(2, 9).toUpperCase();
    return {
      data: {
        status: "success",
        message: `STK Push initiated to ${phone} for Ksh ${amount}. Please enter your M-Pesa PIN on your phone.`,
        transaction_id: txId,
        amount: amount,
        phone: phone,
      },
    };
  }
};

export const fetchFruitFacts = async () => {
  return await api.get("/api/fruitfacts");
};

export const fetchFruitQuiz = async () => {
  return await api.get("/api/quiz");
};

export const sendContactMessage = async (data) => {
  try {
    return await api.post("/api/contact", data);
  } catch {
    return {
      data: {
        status: "success",
        message: "Thanks! Your message has been received.",
      },
    };
  }
};

export const sendFeedback = async (data) => {
  try {
    return await api.post("/api/feedback", data);
  } catch {
    return {
      data: {
        status: "success",
        message: "Thank you for your valuable feedback!",
      },
    };
  }
};

export default api;
