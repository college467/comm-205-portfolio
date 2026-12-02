// Edit this file, save, and refresh. All content belongs here.
// Paths are relative to this folder, e.g. assets/portrait.jpg.
const DATA = {
  name: "Ashton Kopelevich",
  photo: "assets/IMG_3012.JPG", // Solo portrait: assets/portrait.jpg
  tagline: "Communications Portfolio",
  course: "COMM 205",
  about: {
    undergrad: "Howdy! I am a Sophomore undegraduate majoring in Computer Science and minoring in Cybersecurity. In addition to classes, I am also part of the Cybersecurity Club and doing AI Privacy Research.", // What you are studying and doing in undergrad
    learning: "Over the course of this semester, I have been given the opportunity to develop my public speaking skills by giving presentation on various topics in my industry. In particular, I have grown my skills by needing to explain complicated topics to a non-technical audience.", // What you have been learning in this class
    speaking: "Previously, I got speaking experience from my membership in Texas Cyber Range. There, I worked on a semester-long project and presented it in front of a panel of industry professionals and professors."  // Other public speaking opportunities
  },
  // Slides/outlines accept PDF or DOCX paths. Google Docs/Slides embed URLs also work.
  // video: paste the full unlisted YouTube link; null means no recording.
  speeches: [
    { title: "The Great IPv4 Drought", purpose: "To educate the layman on an important shift happening in networking, as well as demistifying IP Addresses.", summary: "In this speech, I explain what IP Addresses are, as well as why IPv4 addresses are becoming scarce and expensive. Lastly, I justify the importance of IPv6 as the logical replacement.", keyPoints: ["IPv4 Addresses are like mailing addresses", "There are too few addresses for the internet", "IPv4 causes slower connections and expense for the user", "How IPv6 fixes this"], slides: "assets/speech_1_slides.pdf", outline: "assets/speech_1_outline.docx", video: "https://youtu.be/zajrXZsGsJo" },
    { title: "The Hidden Complexities of WiFi", purpose: "To educate the layman on the engineering rigor behind modern WiFi, especially focusing on roaming and frequencies.", summary: "In this speech, I explain the reason for many frequencies of WiFi bands, how frequencies are switched during roaming, and compare this to a piano analogy.", keyPoints: ["How WiFi works","Why interference is a problem", "Why multiple frequencies are needed", "How frequencies are switched during roaming"], slides: "assets/speech_2_slides.pdf", outline: "assets/speech_2_outline.docx", video: "https://youtu.be/8STNri83CFY" },
    { title: "Between a Rock and a Large Database: Build or Buy", purpose: "To educate the layman on the core conflict most businesses face when building their online presence. Mainly, how much should they build in house versus use an existing product?", summary: "In this speech, I explain the pros and cons behind both lines of thinking and attempt to persuade the audience that a nuanced perspective is need. Namely, buy first and build at scale.", keyPoints: ["What does it mean to build or buy?", "The dillemma in the context of Payment Services", "Why buying can save money and time", "The cons of buying", "How to compromise"], slides: "assets/speech_3_slides.pdf", outline: "assets/speech_3_outline.docx", video: "https://youtu.be/A3U31s4AUaA" },
    { title: "The FODHSF", purpose: "To educate entreprenuers on a revolutionary new gadget which will make drinking much easier.", summary: "In this speech, I along with a team of professionals pitch a brilliant idea for a SaaS-based service which offers a self-sucking straw. A brilliant innovation.", keyPoints: ["Why sucking on a straw is unhealthy", "How straws can hurt your jaw and contribute to cavities", "Introduction to our straw", "Analytics-system which monitors sugar intake", "Complementary dating-service and points"], slides: "assets/speech_4_slides.pdf", outline: "assets/speech_4_outline.docx", video: null }
  ],
  // file: PDF or DOCX; images: page screenshots; audio: MP3/WAV; embed: provider embed URL.
  // link: optional original/download URL. All fields can remain blank while drafting.
  classwork: [
    { name: "FAQ Paper", description: "In this paper, I discuss a series of Frequently Asked Questions about my Speech 3.", importance: "In this speech, I aim to dispell any confusion over my presentation and dive deeper into how the decision is made to build or buy.", file: "assets/FAQ_paper.docx", images: [], audio: "", embed: "", link: "" },
    { name: "Analogies Paper", description: "In this paper, I discuss my Speech 2 presentation as an analogy. Namely, I relate music to wave frequencies. I wrote two papers, one meant for a college audience and a simpler paper for Middle Schoolers.", importance: "By reframing my argument in an easy to follow analogy and rewriting it for a younger audience, I can better educate more people.", file: "assets/analogies_paper.docx", images: [], audio: "", embed: "", link: "" },
    { name: "Podcast Assignment", description: "In this podcast, the team behind the award winning FODHSF discussed more about the importance and impact of the product, as well as future plans. In addition, we have a guest-speaker from another brilliant product.", importance: "Through this product, we aim to educate more people on the unspeakable genius of the FODSHF, and encourage investment.", file: "", images: [], audio: "", video: "https://youtu.be/l0H93kFY0Qw", embed: "", link: "" }
  ]
};
