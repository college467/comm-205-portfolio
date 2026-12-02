// DOCX files render inside their own frame so document styles stay isolated.
async function renderDocx() {
  const status = document.getElementById("status");
  const container = document.getElementById("document");
  try {
    const params = new URLSearchParams(location.search);
    const file = params.get("file");
    if (!file) throw new Error("No document was selected.");
    const url = new URL(file, location.href);
    if (!/^(https?:|file:)$/.test(url.protocol)) throw new Error("Unsupported document address.");
    if (location.protocol === "file:") {
      throw new Error("To preview Word files locally, open the portfolio through a local web server. See README.txt. You can still open the original using the link below this preview.");
    }
    if (!globalThis.docx || !globalThis.JSZip) throw new Error("The Word preview library could not load. Check your internet connection, or open the original file using the link below this preview.");
    document.title = params.get("label") || "Document preview";
    container.setAttribute("aria-label", document.title);
    const response = await fetch(url);
    if (!response.ok) throw new Error("The document could not be loaded. Check its file path and viewing permissions.");
    await docx.renderAsync(await response.arrayBuffer(), container, null, {
      ignoreWidth: true,
      ignoreHeight: true,
      breakPages: false,
      renderAltChunks: false
    });
    status.hidden = true;
  } catch (error) {
    container.replaceChildren();
    status.textContent = error.message || "Preview unavailable. Open the original file using the link below this preview.";
  }
}
if (typeof document !== "undefined") renderDocx();
if (typeof module !== "undefined") module.exports = { renderDocx };
