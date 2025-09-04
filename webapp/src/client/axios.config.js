import axios from "axios";
import auth from "./auth";

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_API,
  decompress: true, // default
  timeout: 30000, // default is `0` (no timeout)
  withCredentials: true, // default false
});

axiosInstance.interceptors.response.use(
  function onFulfilled(response) {

    if (response.headers.has("location")) {
      if (window.location.pathname !== response.headers["location"])
        window.location.href = response.headers["location"];
      return response;
    }

    return response;
  },
  async function onRejected(error) {
    
    if (window.location.pathname.startsWith("/admin")&&error.response.headers.has("location")) {
        window.location.href = error.response.headers["location"];
      return error.response;
    }

    if (error.response.status == 401) {
      const originalRequest = error.config;

      await auth.refreshToken();
      return axiosInstance(originalRequest); // Retry original request
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
