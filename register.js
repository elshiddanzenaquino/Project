document.getElementById("submitButton").addEventListener("click", async () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const messageArea = document.getElementById("messageArea");
  messageArea.textContent = "Submitting...";

  // Make the data you get as a JS Object
  const data = {
    name: name,
    email: email,
    password: password,
  };

  try {
    // This is how to use fetch API to send Post request to backend endpoint
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        // This is how you tell the server that the data is in JSON format
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data), //Convert the JS object to a JSON string
    });

    if (response.ok) {
      const result = await response.text();
      messageArea.textContent = "Success: " + result;
      // Clear form fields if successful
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("password").value = "";
    } else {
      const errorText = await response.text();
      messageArea.textContent = "Error: " + errorText;
      messageArea.style.color = "red";
    }
  } catch (error) {
    console.error("Network error:", error);
    messageArea.textContent = "Network error during submission.";
    messageArea.style.color = "red";
  }
});

document.getElementById("back-login").addEventListener("click", () => {
  window.location.href = "login.html";
});
