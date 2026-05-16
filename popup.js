const qrContainer = document.getElementById("qrcode");
const textArea = document.getElementById("customText");

function generateQR(text) {
  qrContainer.innerHTML = "";

  new QRCode(qrContainer, {
    text: text,
    width: 220,
    height: 220
  });
}

// Load current page URL automatically when popup opens
(async function init() {
  const tabs = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const currentUrl = tabs[0].url;

  // Put URL in textarea
  textArea.value = currentUrl;

  // Generate QR immediately
  generateQR(currentUrl);
})();

// Auto-generate while typing
textArea.addEventListener("input", () => {
  const text = textArea.value.trim();

  if (text) {
    generateQR(text);
  }
});
