const copyButton = document.getElementById("copy");
const address = document.getElementById("address");
const feedback = document.getElementById("status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      feedback.textContent = "Email address copied.";
    } catch {
      feedback.textContent = "Select the email address above and copy it manually.";
    }
  });
}
