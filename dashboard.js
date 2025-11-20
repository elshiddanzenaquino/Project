function decodeJwtToken(token) {
  try {
    const payloadBase64 = token.split(".")[1];
    // Use atob() to decode the Base64 string to a raw JSON string
    const rawPayload = atob(payloadBase64);
    return JSON.parse(rawPayload);
  } catch (e) {
    console.error("Failed to decode JWT:", e);
    return null;
  }
}

async function fetchDashboardData() {
  const token = localStorage.getItem("userToken");
  const messageEl = document.getElementById("welcomeMessage");

  if (!token) {
    messageEl.textContent = "You are not logged in. Redirecting to login...";
    window.location.href = "login.html";
    return;
  }

  // Decode the token locally to get the user's email immediately
  const userInfo = decodeJwtToken(token);
  if (userInfo && userInfo.email) {
    messageEl.textContent = `Welcome, ${userInfo.email}! Loading data from server...`;
  } else {
    // Fallback message if decode fails, we still rely on server check below
    messageEl.textContent = "Welcome! Loading data from server...";
  }

  try {
    // This fetch call still verifies the token on the server side for security
    const response = await fetch("http://localhost:3000/api/dashboard-data", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      // The server response can confirm the welcome message with dynamic data
      messageEl.textContent = data.message;
    } else {
      const errorText = await response.text();
      messageEl.textContent = `Failed to load dashboard: ${errorText}`;
      localStorage.removeItem("userToken");
      window.location.href = "login.html";
    }
  } catch (error) {
    messageEl.textContent = "Network error while fetching data.";
  }
}

fetchDashboardData();

// Buttons
document.getElementById("signout-button").addEventListener("click", () => {
  window.location.href = "login.html";
});

document.getElementById("calculator").addEventListener("click", () => {
  window.location.href = "calcu.html";
});

document.getElementById("todo-page").addEventListener("click", () => {
  window.location.href = "todo.html";
});
