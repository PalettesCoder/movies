import axios from "axios";

// This is a placeholder for your real API
const API = axios.create({
  baseURL: "https://api-placeholder.com",
});

export const loginUser = async (data) => {
  // Mocking the API response for this personal project
  // In a real app, you would use: return API.post("/login", data);
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.username === 'harsha' && data.password === 'admin123') {
        resolve({
          data: {
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock_token_for_harsha",
            user: { username: "harsha", role: "admin" }
          }
        });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 800);
  });
};
