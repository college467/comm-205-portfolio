function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function safeUrl(value) {
  const s = String(value || "").trim();
  return !s || (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(s) && !/^https?:\/\//i.test(s)) ? "" : s;
}
function linkTag(label, url) {
  const u = safeUrl(url);
  return u ? `<a class="text-link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : "";
}
function copy(value, prompt) {
  return value ? `<p class="prose">${esc(value)}</p>` : `<p class="placeholder">${esc(prompt)}</p>`;
}
function navView(page) {
  return `<a class="skip" href="#main">Skip to content</a><header><a class="wordmark" href="index.html">${esc(DATA.name)}<span>${esc(DATA.course)}</span></a><nav aria-label="Main navigation">${[["home","index.html","Introduction"],["speeches","speeches.html","Speeches"],["classwork","classwork.html","Classwork"]].map(([key,url,label]) => `<a href="${url}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav></header>`;
}
function homeView(d) {
  return `<section class="hero"><div><p class="eyebrow">${esc(d.course)} / ePortfolio</p><h1>${esc(d.name)}</h1><p class="subtitle">${esc(d.tagline)}</p><a class="button" href="speeches.html">Explore the speeches</a></div><figure class="portrait">${safeUrl(d.photo) ? `<img src="${esc(safeUrl(d.photo))}" alt="Portrait of ${esc(d.name)}">` : `<div class="portrait-placeholder"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="27" r="13"/><path d="M14 73c0-18 10-28 26-28s26 10 26 28"/></svg><span>Your portrait here</span><small>Add your photo in data.js</small></div>`}<figcaption>Introduction</figcaption></figure></section><section class="about-grid" aria-label="About me">${[["Background","Undergraduate life",d.about.undergrad,"Add what you’re studying and doing in undergrad."],["In the classroom","What I’ve learned",d.about.learning,"Add what you’ve been learning in COMM 205."],["Beyond the classroom","Speaking experience",d.about.speaking,"Add your other public speaking opportunities."]].map(([tag,title,text,prompt])=>`<article><p class="eyebrow">${tag}</p><h2>${title}</h2>${copy(text,prompt)}</article>`).join("")}</section><section class="collections" aria-label="Portfolio collections"><a href="speeches.html"><p class="eyebrow">Speech collection</p><h2>Four speeches.</h2><p>Summaries, slides, outlines & recordings</p><span class="text-link">View speeches</span></a><a href="classwork.html"><p class="eyebrow">Course collection</p><h2>The other work.</h2><p>FAQ paper, analogies paper & podcast</p><span class="text-link">View classwork</span></a></section>`;
}
function youtubeEmbed(value) {
  try {
    const u = new URL(value), host = u.hostname.replace(/^www\./, "");
    if (!["youtube.com","m.youtube.com","youtu.be","youtube-nocookie.com"].includes(host)) return "";
    const id = host === "youtu.be" ? u.pathname.slice(1) : u.searchParams.get("v") || u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
    return /^[\w-]{11}$/.test(id || "") ? `https://www.youtube-nocookie.com/embed/${id}` : "";
  } catch { return ""; }
}
function documentUrl(value) {
  return safeUrl(value).replace(/(docs\.google\.com\/(?:document|presentation)\/d\/[^/]+)\/(?:edit|view).*$/, "$1/preview");
}
function emptyMedia(label, detail) {
  return `<div class="empty-media"><span class="media-icon" aria-hidden="true">${label === "Recording" ? "?" : "?"}</span><strong>${esc(label)}</strong><span>${esc(detail)}</span></div>`;
}
function documentPreview(url, label) {
  const src = documentUrl(url);
  const preview = /\.docx(?:[?#]|$)/i.test(src) ? `docx-viewer.html?file=${encodeURIComponent(src)}&label=${encodeURIComponent(label)}` : src;
  return src ? `<iframe class="document-frame" src="${esc(preview)}" title="${esc(label)}" loading="lazy"></iframe><div class="resource-link">${linkTag("Open " + label.toLowerCase(),url)}</div>` : emptyMedia(label,"Add a PDF, DOCX, or document embed URL");
}
function speechCard(s,i) {
  const title = s.title || `Speech ${i+1}`, video = youtubeEmbed(s.video), points = (s.keyPoints || []).filter(Boolean);
  return `<article class="speech" id="speech-${i+1}"><p class="eyebrow">Speech ${i+1}</p><h2>${esc(title)}</h2><div class="speech-overview${s.video === null ? " no-recording" : ""}"><div><h3>Overview</h3>${copy(s.summary,"Add your short summary of this speech.")}<h3>Purpose</h3>${copy(s.purpose,"Explain your purpose in presenting this topic.")}<h3>Key points</h3>${points.length ? `<ul>${points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>` : copy("","Add your key points in data.js.")}</div>${s.video === null ? "" : `<div class="recording">${video ? `<iframe class="video-frame" src="${esc(video)}" title="${esc(title)} recording" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>` : emptyMedia("Recording","Add the unlisted YouTube link")}${linkTag("Watch on YouTube",s.video)}</div>`}</div><div class="materials"><section><h3>Slides</h3>${documentPreview(s.slides,title+" slides")}</section><section><h3>Outline</h3>${documentPreview(s.outline,title+" outline")}</section></div></article>`;
}
function workCard(w) {
  const video = youtubeEmbed(w.video || w.embed);
  const images = (w.images || []).filter(safeUrl), hasMedia = video || safeUrl(w.file) || safeUrl(w.audio) || safeUrl(w.embed) || images.length;
  return `<article class="work"><div><p class="eyebrow">Classwork</p><h2>${esc(w.name)}</h2>${copy(w.description,"Add your description of this assignment.")}<h3>Reflection</h3>${copy(w.importance,"Add what you learned or why this work mattered.")}<div class="links">${linkTag("Open original",w.link)}${linkTag("Open file",w.file)}</div></div><div class="work-preview">${safeUrl(w.file) ? documentPreview(w.file,w.name) : ""}${safeUrl(w.audio) ? `<audio controls preload="metadata" src="${esc(safeUrl(w.audio))}">Audio playback unavailable.</audio>${linkTag("Open audio",w.audio)}` : ""}${video ? `<iframe class="video-frame" src="${esc(video)}" title="${esc(w.name)} video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>${linkTag("Watch on YouTube",w.video || w.embed)}` : safeUrl(w.embed) ? `<iframe class="document-frame" src="${esc(safeUrl(w.embed))}" title="${esc(w.name)} player" loading="lazy" allow="encrypted-media; fullscreen" allowfullscreen></iframe>` : ""}${images.length ? `<div class="gallery">${images.map((src,i)=>`<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(w.name)}, page ${i+1}" loading="lazy"></a>`).join("")}</div>` : ""}${!hasMedia ? emptyMedia(w.name === "Podcast Assignment" ? "Podcast" : "Document preview",w.name === "Podcast Assignment" ? "Add audio, an embed, or page images" : "Add your PDF or page images") : ""}</div></article>`;
}
function pageView(page,d) {
  if (page === "speeches") return `<section class="page-heading"><p class="eyebrow">${esc(d.course)} / Speech collection</p><h1>The speeches.</h1></section><nav class="speech-index" aria-label="Jump to speech">${d.speeches.map((s,i)=>`<a href="#speech-${i+1}">${esc(s.title || `Speech ${i+1}`)}</a>`).join("")}</nav>${d.speeches.map(speechCard).join("")}`;
  if (page === "classwork") return `<section class="page-heading"><p class="eyebrow">${esc(d.course)} / Course collection</p><h1>The other work.</h1></section>${d.classwork.map(workCard).join("")}`;
  return homeView(d);
}
function mount() {
  const app = document.getElementById("app"), page = app.dataset.page;
  document.title = `${DATA.name} | ${page === "home" ? "Introduction" : page === "speeches" ? "Speeches" : "Classwork"}`;
  app.innerHTML = navView(page)+`<main id="main">${pageView(page,DATA)}</main><footer><span>${esc(DATA.name)}</span><span>${esc(DATA.course)} · ePortfolio</span><a href="#main">Back to top</a></footer>`;
}
if (typeof document !== "undefined") mount();
if (typeof module !== "undefined") module.exports = { esc, safeUrl, linkTag, youtubeEmbed, documentUrl, speechCard, workCard, pageView };

