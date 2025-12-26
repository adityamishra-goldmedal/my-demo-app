import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7024/api", // अपनी .NET API का base URL
});

// AUTO-ATTACH TOKEN
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log(token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;       //Auto-Attach Token (BEST PRACTICE)
  }
  console.log(config)
  return config;
});

// GLOBAL TOKEN EXPIRY HANDLER
API.interceptors.response.use(
  (response) => response,
  (error)=>{
    // If token expired or invalid
    if(error.response?.status === 401){
      console.log("Token was expired");

      localStorage.clear();

      // Redirect user to login page (DefaultErp)
      window.location.href = "/default";
    }
    return Promise.reject(error);
  }
);

export default API;
