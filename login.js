document.getElementById("reg-button").addEventListener("click", () => {
  window.location.href = "register.html";
});

document
  .getElementById("loginForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent the default form submission (page reload)

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const messageArea = document.getElementById("messageArea");
    messageArea.textContent = "Logging in...";

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const { token, message } = await response.json(); // Expect a JSON object with token and message
        messageArea.textContent = message;
        messageArea.style.color = "green";

        // *** IMPORTANT: Implement Session Management (Step 2) ***
        // Store the received JWT securely. For this example, we use localStorage,
        // but remember it's vulnerable to XSS. A better way uses HttpOnly Cookies
        // set by the server.
        localStorage.setItem("userToken", token);

        // Redirect to the protected dashboard page after successful login
        window.location.href = "dashboard.html";
      } else {
        const errorText = await response.text();
        messageArea.textContent = "Error: " + errorText;
        messageArea.style.color = "red";
      }
    } catch (error) {
      console.error("Network error:", error);
      messageArea.textContent = "Network error during login.";
      messageArea.style.color = "red";
    }
  });
