const form = document.querySelector("#qr-form");
const linkInput = document.querySelector("#link");
const foregroundInput = document.querySelector("#foreground");
const backgroundInput = document.querySelector("#background");
const sizeInput = document.querySelector("#size");
const canvas = document.querySelector("#qr-canvas");
const statusText = document.querySelector("#status");
const downloadButton = document.querySelector("#download");
const copyButton = document.querySelector("#copy-link");

const ctx = canvas.getContext("2d");

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

function normalizeLink(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

async function generateQr(link) {
  const size = Number(sizeInput.value);
  const foreground = encodeURIComponent(foregroundInput.value);
  const background = encodeURIComponent(backgroundInput.value);
  const qrUrl =
    `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}` +
    `&color=${foreground.slice(3)}&bgcolor=${background.slice(3)}` +
    `&data=${encodeURIComponent(link)}`;

  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = qrUrl;

  await image.decode();
  canvas.width = size;
  canvas.height = size;
  ctx.fillStyle = backgroundInput.value;
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(image, 0, 0, size, size);
}

async function updateQr() {
  const link = normalizeLink(linkInput.value);

  try {
    new URL(link);
  } catch {
    setStatus("Paste a valid link first.", true);
    return;
  }

  try {
    setStatus("Generating QR code...");
    await generateQr(link);
    setStatus(`QR ready for ${link}`);
    const url = new URL(window.location.href);
    url.searchParams.set("link", link);
    window.history.replaceState({}, "", url);
  } catch {
    setStatus("Could not generate QR code. Check your connection.", true);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateQr();
});

for (const input of [foregroundInput, backgroundInput, sizeInput]) {
  input.addEventListener("input", updateQr);
}

downloadButton.addEventListener("click", () => {
  const anchor = document.createElement("a");
  anchor.download = "link-to-qr.png";
  anchor.href = canvas.toDataURL("image/png");
  anchor.click();
});

copyButton.addEventListener("click", async () => {
  const link = normalizeLink(linkInput.value);
  await navigator.clipboard.writeText(link);
  setStatus("Copied link to clipboard.");
});

const initialLink = new URLSearchParams(window.location.search).get("link");
if (initialLink) {
  linkInput.value = initialLink;
}

updateQr();
