EDITING YOUR PORTFOLIO

Open index.html in your browser. No installation or build is required.
Edit data.js in your text editor, save, then refresh the browser.

1. Fill in name, photo, and the three about fields.
2. Fill in each of the four speech entries.
3. Fill in the three classwork entries.
4. Place your images, PDFs, and audio in assets/.

EXAMPLE SPEECH ENTRY (replace the empty values with your own words):
{
  title: "Your title",
  purpose: "Your purpose",
  summary: "Your summary",
  keyPoints: ["Your first point", "Your second point"],
  slides: "assets/speech-1-slides.pdf",
  outline: "assets/speech-1-outline.pdf",
  video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
}

Use a solo portrait for photo, e.g. "assets/portrait.jpg".
Export PowerPoint slides and Word outlines as PDFs for inline viewing.
YouTube watch links and youtu.be links become embedded players automatically.
Google Docs/Slides edit URLs are converted to preview URLs; ensure visitors have viewing access.
For Google Slides published embeds, paste the embed URL from Publish to the web.
For classwork: file displays a PDF, images displays page screenshots, audio displays a player,
and embed displays a provider's iframe URL. A normal sharing link may block embedding.
Keep optional original/download links in link. Don't rely only on links for the assignment.
PDF embedding support varies on mobile; page screenshots are a useful alternative.

Blank fields deliberately display prompts, not invented assignment text.
Replace every prompt before submitting. Check all four recordings and all document previews
while signed out of their providers to confirm that your instructor can access them.

Use double quotes for strings. Escape a double quote inside a string with \".
Use \n for a line break inside a string. Keep commas between fields and entries.
Do not rename property names such as keyPoints or importance.

FILES
  data.js        Your content
  render.js      Page generation and embeds
  style.css      Colors, layout, mobile styling
  index.html     Introduction
  speeches.html  All four speeches and materials
  classwork.html FAQ, analogies, podcast
  assets/        Your files

HOSTING
This is a static website. Upload the portfolio folder contents to a static host.
Local viewing works by double-clicking index.html. For a local HTTP preview:
  python -m http.server 8000 --directory portfolio
Then open http://localhost:8000.

Speech 4 has video: null to omit its recording area. An empty video string shows a draft prompt.
The podcast video field accepts a normal YouTube link and displays it as an embedded player.

WORD DOCUMENT PREVIEWS
Use a .docx path wherever you would use a PDF, for example:
  outline: "assets/speech_3_outline.docx"
  file: "assets/faq.docx"
The preview displays inline and retains an original-file link.
Word previews use docx-preview (https://github.com/VolodymyrBaydalka/docxjs)
and JSZip, loaded from jsDelivr. The document is rendered in your browser.
Internet access is required to load these libraries. Word layout is approximate.

For Word previews, use a local server rather than double-clicking index.html:
  python -m http.server 8000 --directory portfolio
Open http://localhost:8000. If your terminal is already in portfolio, omit --directory portfolio.
Once hosted, Word previews work directly from the site URL. External file URLs must allow browser access (CORS).

RECOMMENDED LOCAL PREVIEW
Double-click start-portfolio.cmd in the COMM 205 folder.
It always serves the correct folder, regardless of the terminal's current directory.
Open http://localhost:8001/ while the server is running.
Use forward slashes in data.js paths: assets/speech_3_outline.docx
