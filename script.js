const contactForm = document.getElementById("contactForm");
const contactFormStatus = document.getElementById("contactFormStatus");

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const formData = new FormData(contactForm);
  const payload = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    message: String(formData.get("message") || "").trim(),
  };

  if (!payload.name || !payload.email || !payload.message) {
    contactFormStatus.textContent = "Please fill all fields before sending.";
    return;
  }

  contactFormStatus.textContent = "Sending your message...";
  if (submitButton) submitButton.disabled = true;

  try {
    const response = await fetch("https://formsubmit.co/ajax/sdg@shubhamdogra.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        _subject: "New message from creative.shubhamdogra.com",
        _template: "table",
        _captcha: "false",
      }),
    });
    if (!response.ok) throw new Error("Request failed");
    contactForm.reset();
    contactFormStatus.textContent = "Thanks! Your message has been sent.";
  } catch {
    contactFormStatus.textContent = "Could not send right now. Please email me at sdg@shubhamdogra.com.";
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
