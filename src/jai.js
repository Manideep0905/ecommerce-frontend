const contentContainer = document.getElementById("container-content");
const loginform = document.getElementById("login-form");
const baseEndpoint = "http://127.0.0.1:8000/api";

if (loginform) {
  loginform.addEventListener("submit", handleLogin);
}

// Check if user is already logged in
window.addEventListener("DOMContentLoaded", () => {
  const access = localStorage.getItem("access");
  if (access) {
    showLoggedInState();
    getProductList();
  }
});

async function handleLogin(event) {
  event.preventDefault();

  const loginEndpoint = `${baseEndpoint}/token/`;
  let loginFormData = new FormData(loginform);
  let loginObjectData = Object.fromEntries(loginFormData);
  let bodydata = JSON.stringify(loginObjectData);

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: bodydata,
  };

  try {
    const response = await fetch(loginEndpoint, options);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    handleAuthData(data);
  } catch (error) {
    console.error("login failed", error);
    alert("Login failed. Please check your credentials.");
  }
}

function handleAuthData(authData) {
  localStorage.setItem("access", authData.access);
  localStorage.setItem("refresh", authData.refresh);
  showLoggedInState();
  getProductList();
}

async function refreshToken() {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) {
    console.error("no refresh token found");
    return;
  }

  const endpoint = `${baseEndpoint}/token/refresh/`;
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${refresh}`,
    },
    body: JSON.stringify({
      refresh: localStorage.getItem("refresh"),
    }),
  };

  try {
    const response = await fetch(endpoint, options);
    const data = await response.json();
    console.log(data);
    data && data.access
      ? localStorage.setItem("access", data.access)
      : console.log("login again");
  } catch (error) {
    console.error("error", error);
  }
}

function getOptions(method, body) {
  const access = localStorage.getItem("access");
  if (!access) {
    console.error("no access token found");
    return;
  }

  return {
    method: method === null ? "GET" : method,
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${access}`,
    },
    body: body ? body : null,
  };
}

async function getProductList() {
  const endpoint = "http://127.0.0.1:8000/room/";
  const access = localStorage.getItem("access");

  const options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${access}`,
    },
  };

  try {
    const response = await fetch(endpoint, options);
    const data = await response.json();
    console.log(data);
    writeToContainer(data);
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}
