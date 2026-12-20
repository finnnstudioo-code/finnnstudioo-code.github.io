(function () {
  "use strict";

  var TOOLS = [{"id":"appubot","name":"AppuBot","maker":"AppuBot","category":"Chat","type":"Desktop app","summary":"Open-source AI agent app that runs AI teammates in your browser and apps, free on your own computer.","price":"Free","priceNote":"The pricing section lists “Free $0 / forever” on your own computer. Optional AppuBot Cloud plans start with Starter at “$1 for 3 days, then $19/mo”.","signup":"Uses your own AI plan (ChatGPT, Claude, Google AI, SuperGrok and others) or free local models.","api":"Not verified","url":"https://appu.bot/free","site":"appu.bot","about":"AppuBot is an open-source desktop AI agent app for Mac, Windows and Linux, with phone apps for iOS and Android. You describe a job in plain words, and a bot does it in your browser and in apps such as Gmail, Slack, Notion, GitHub and Google Drive, on demand or on a schedule. Bots ask before actions you want to check. They run on the AI plan you already pay for, such as Claude, ChatGPT, Grok, Cursor or GitHub Copilot, or on free local models with OpenCode, Ollama or LM Studio.","start":[{"title":"Download AppuBot","detail":"Get the free app for macOS, Windows or Linux from appu.bot/free. App Store and Google Play apps are also listed."},{"title":"Connect your AI","detail":"Sign in with an AI plan you already have, or use a local model through Ollama, LM Studio or OpenCode."},{"title":"Describe a task","detail":"Say what you need in plain words and let the bot plan and do it."},{"title":"Approve and schedule","detail":"Choose how much each bot may do alone, then set routines to repeat daily or weekly."}],"limits":["Free use on your own computer needs your machine to stay on. Bots that keep running with your computer off need an optional paid AppuBot Cloud plan, from $19/mo after a $1 3-day trial.","You need your own AI subscription or a local model setup."],"tags":["appubot","ai agents","agents","free","open source","desktop","automation","local models"],"finnPick":true,"featured":true,"checked":"20 Dec 2026, against appu.bot/free","glance":[["Platforms","Mac, Windows, Linux, iOS, Android"],["Pricing","Free on your computer (optional Cloud from $19/mo)"]]},{"id":"google-ai-studio-free-gemini","name":"Google AI Studio — Free Gemini","maker":"Google","category":"Chat","type":"Web app","summary":"Google’s free web playground for its Gemini models, with prompts, file uploads and API keys.","price":"Free","priceNote":"The official Gemini API pricing page lists a Free tier with “Free input & output tokens” and “Google AI Studio access”. On the Free tier, content is used to improve Google’s products. Paid tiers add higher limits.","signup":"Google Account sign-in required. Users must be 18 or older, and Google AI Studio is only available in supported regions.","api":"Yes, through the Gemini API. API keys are created in Google AI Studio.","url":"https://aistudio.google.com/","site":"aistudio.google.com","about":"Google AI Studio is Google’s browser-based workspace for its Gemini models. You sign in with a Google Account, pick a model, and chat or write prompts, including with uploaded files. The pricing page lists many Gemini models as “Free of charge” on the Free tier, such as Gemini 3.8 Flash, Gemini 3.6 Flash and Gemini 3.5 Flash-Lite, while some top models are not on the Free tier. It is also where developers create Gemini API keys and test prompts before using them in code.","start":[{"title":"Open Google AI Studio","detail":"Use the official link on this page and sign in with a Google Account."},{"title":"Choose a model","detail":"Pick a Gemini model from the model list. Models marked free on the pricing page cost nothing on the Free tier."},{"title":"Write a prompt","detail":"Type your prompt, attach a file if needed, and run it."},{"title":"Optional: get an API key","detail":"Developers can create a Gemini API key in AI Studio to use the same models from code."}],"limits":["The Free tier has limited access to certain models; some of Google’s most capable models are not available on it.","Free-tier API use is rate-limited (requests per minute and per day).","On the Free tier, Google uses content to improve its products, so do not submit sensitive, confidential or personal information.","You must be 18 or older, and the service is only available in supported regions."],"tags":["free gemini","google ai studio","gemini","free chat","google","api","prompts"],"finnPick":true,"featured":true,"checked":"20 Dec 2026, against Google AI Studio and the official Gemini API pricing and terms pages"},{"id":"aifreeforever","name":"AIFreeForever Free AI Chat","maker":"AIFreeForever","category":"Chat","type":"Web app","summary":"Free AI chat with GPT, Claude, Gemini and 100+ other models in one chatbot.","price":"Free","priceNote":"The chat page lists “100% Free”, “No subscription” and “No credit card”, and says chats are funded by ads. A fair usage policy applies.","signup":"Unverified. The page says the first few messages need no sign-up, then an email code; its FAQ says login is optional.","api":"Not verified","url":"https://aifreeforever.com/chat","site":"aifreeforever.com","about":"A web chatbot where you pick a model, ask a question, and switch models to compare answers. The page says it offers 101 AI models, including GPT, Claude, Gemini, DeepSeek, Qwen, Grok, Kimi and GLM, with live web access on every model, PDF, Word and Excel uploads, image generation, and multi-model compare.","start":[{"title":"Open the chat page","detail":"Use the official link on this page."},{"title":"Pick a model","detail":"Choose from the model list, then type your question."},{"title":"Compare answers","detail":"Switch models or use multi-model compare to see different replies."}],"limits":["After the first few messages the site may ask you to verify your email with a one-time code.","A fair usage policy applies to free chat."],"tags":["free chat","multi-model","no credit card","compare"]},{"id":"chatgpt","name":"ChatGPT","maker":"OpenAI","category":"Chat","type":"Web app","summary":"OpenAI’s chat assistant for writing, answers, images and voice.","price":"Freemium","priceNote":"The official pricing page lists a Free plan at $0/month plus paid Go, Plus and Pro plans.","signup":"Check the site. The free plan’s sign-up rule was not confirmed.","api":"Yes, through the OpenAI API","url":"https://chatgpt.com","site":"chatgpt.com","about":"OpenAI’s hosted assistant. The free plan includes limited uploads, image creation, voice and research, and paid plans raise the limits.","start":[{"title":"Open ChatGPT","detail":"Go to chatgpt.com from the official link."},{"title":"Start on the Free plan","detail":"Try a small task before deciding whether a paid plan is worth it."}],"limits":["Free plan usage is limited compared with paid plans."],"tags":["assistant","writing","images","voice"]},{"id":"claude","name":"Claude","maker":"Anthropic","category":"Chat","type":"Web app","summary":"Anthropic’s assistant for writing, analysis and coding.","price":"Freemium","priceNote":"The official pricing page lists a Free plan at $0, “Free for everyone”, with limited usage, plus paid Pro and Max plans.","signup":"Account required to chat.","api":"Yes, through the Claude Platform","url":"https://claude.ai","site":"claude.ai","about":"Claude is Anthropic’s hosted assistant. It is widely used for long documents, careful writing and coding help.","start":[{"title":"Open claude.ai","detail":"Sign in, then start a new chat."},{"title":"Upload a document","detail":"Ask questions about a file to test it on your own work."}],"limits":["The Free plan has limited usage that resets on a rolling basis."],"tags":["assistant","writing","coding","documents"]},{"id":"gemini","name":"Gemini","maker":"Google","category":"Chat","type":"Web app","summary":"Google’s assistant for chat, writing and research.","price":"Freemium","priceNote":"The official subscriptions page lists a Free plan at $0 per month that needs a Google Account, plus paid Google AI plans.","signup":"Google Account required for the Free plan.","api":"Yes, through the Gemini API","url":"https://gemini.google.com","site":"gemini.google.com","about":"Gemini is Google’s assistant, connected to Google’s apps and services.","start":[{"title":"Open Gemini","detail":"Sign in with a Google Account."},{"title":"Ask a question","detail":"Start with something you already know so you can judge the answer."}],"limits":["Paid plans add higher limits and extra features."],"tags":["assistant","google","research"]},{"id":"duckai","name":"Duck.ai","maker":"DuckDuckGo","category":"Chat","type":"Web app","summary":"DuckDuckGo’s private AI chat.","price":"Free","priceNote":"The official Duck.ai page describes the product as private AI chat and free.","signup":"Unverified. Whether every feature works with no account was not confirmed.","api":"Not verified","url":"https://duck.ai","site":"duck.ai","about":"A chat product from DuckDuckGo focused on privacy. The page also offers photo and PDF uploads.","start":[{"title":"Open duck.ai","detail":"Type a question in the chat box."},{"title":"Try an upload","detail":"Add a photo or PDF and ask about it."}],"limits":["Feature limits were not listed on the page that was read."],"tags":["private","privacy","free chat","uploads"]},{"id":"copilot","name":"Microsoft Copilot","maker":"Microsoft","category":"Chat","type":"Web app","summary":"Microsoft’s consumer AI chat and image creation.","price":"Freemium","priceNote":"Microsoft describes Copilot as free with a signed-in Microsoft account, with paid plans on top.","signup":"A Microsoft account is needed for the free tier.","api":"Not verified for the consumer app","url":"https://copilot.microsoft.com","site":"copilot.com","about":"Microsoft’s consumer assistant. The older copilot.microsoft.com address redirects to copilot.com.","start":[{"title":"Open Copilot","detail":"Sign in with a Microsoft account."},{"title":"Try chat or create","detail":"Ask a question or generate an image."}],"limits":["Paid plans add more usage and features."],"tags":["assistant","microsoft","images"]},{"id":"nokeep","name":"nokeep","maker":"nokeep","category":"Chat","type":"Web app","summary":"Private AI lab for chat, images, video and characters.","price":"Free","priceNote":"The homepage says “Ask free, no sign-up”, “Free every day”, “No sign-up” and “No card”.","signup":"No sign-up, according to the homepage.","api":"Listed on the site; terms not checked","url":"https://nokeep.ai","site":"nokeep.ai","about":"nokeep presents itself as a private AI lab: answers, pictures, clips, characters and small games from one chat box, with everything kept in your browser.","start":[{"title":"Open nokeep.ai","detail":"Choose Start free."},{"title":"Ask or create","detail":"Use the chat box for answers, or ask for a picture or clip."}],"limits":["The free allowance is described as daily, so limits can apply."],"tags":["free chat","no sign-up","images","video","private"],"finnPick":true},{"id":"perchance","name":"Perchance AI Image Generator","maker":"Perchance","category":"Images","type":"Web app","summary":"Browser text-to-image generator.","price":"Free","priceNote":"The page title reads “AI Image Generator (free, no sign-up, unlimited)”.","signup":"No sign-up, according to the page title.","api":"Not verified","url":"https://perchance.org/ai-text-to-image-generator","site":"perchance.org","about":"A simple text-to-image page on Perchance. Type a prompt and generate images in the browser.","start":[{"title":"Open the generator","detail":"Use the official link."},{"title":"Type a prompt","detail":"Describe the image, pick options, and generate."}],"limits":["Check the page’s own terms before using images commercially."],"tags":["free images","no sign-up","text to image"],"finnPick":true},{"id":"craiyon","name":"Craiyon","maker":"Craiyon","category":"Images","type":"Web app","summary":"Simple browser image generator.","price":"Check site","priceNote":"Pricing was not confirmed from the official site.","signup":"Unverified.","api":"Not verified","url":"https://craiyon.com","site":"craiyon.com","about":"Craiyon is a browser image generator that turns a text prompt into pictures.","start":[{"title":"Open craiyon.com","detail":"Type a prompt in the generator."},{"title":"Check the plan","detail":"Read the site’s pricing page before relying on free use."}],"limits":["Free use and limits were not confirmed."],"tags":["images","text to image","browser"],"finnPick":true},{"id":"raphael","name":"Raphael AI","maker":"Raphael AI","category":"Images","type":"Web app","summary":"AI image generator with image and video tools.","price":"Free","priceNote":"The homepage says “100% Free · No Login Required · Unlimited”. Paid upgrade plans are also offered.","signup":"No login required, according to the homepage.","api":"Not verified","url":"https://raphael.app","site":"raphael.app","about":"Raphael AI offers text-to-image generation along with video, enhance and reference tools.","start":[{"title":"Open raphael.app","detail":"Choose Try it free."},{"title":"Describe the image","detail":"Enter a prompt and generate."}],"limits":["Paid plans exist for extra models and features; check which options are free."],"tags":["free images","no login","text to image","video"],"finnPick":true},{"id":"dezgo","name":"Dezgo","maker":"Dezgo","category":"Images","type":"Web app","summary":"Online AI image and video generator with several apps.","price":"Free","priceNote":"The site FAQ says: “You can use the free version without an account”, with limits such as rate limits and capped image quality.","signup":"No account needed for the free version.","api":"Not verified","url":"https://dezgo.com","site":"dezgo.com","about":"Dezgo offers text-to-image, image-to-image, text-to-video and image tools built on several models.","start":[{"title":"Open dezgo.com","detail":"Pick Text-to-Image or another tool."},{"title":"Generate","detail":"Write a prompt and run it."}],"limits":["The free version has rate limits and capped image quality."],"tags":["free images","no account","video","text to image"],"finnPick":true},{"id":"freegen","name":"FreeGen","maker":"FreeGen","category":"Images","type":"Web app","summary":"AI image generator and photo editor.","price":"Free","priceNote":"The page says “Free AI Image Generator - No Signup” and “Free, no signup”.","signup":"No signup, according to the page.","api":"Not verified","url":"https://freegen.app","site":"freegen.app","about":"FreeGen creates images from a prompt and can edit an uploaded photo with a text instruction.","start":[{"title":"Open freegen.app","detail":"Enter an image prompt."},{"title":"Or edit a photo","detail":"Upload a photo you have the right to edit and describe the change."}],"limits":["Uploaded photos are deleted from its servers within a day, according to the page.","The page’s rules exclude children and nudity."],"tags":["free images","no signup","photo editing"],"finnPick":true},{"id":"flux-schnell","name":"FLUX.1 schnell","maker":"Black Forest Labs","category":"Images","type":"Model files","summary":"Fast Apache-licensed text-to-image model with a public Hugging Face demo.","price":"Free","priceNote":"Listed as free in the reference catalog; the model is Apache-licensed and has a public demo space.","signup":"The demo can be tried on Hugging Face; downloading may need you to accept the repository terms.","api":"Available through some hosting providers; not verified here","url":"https://huggingface.co/spaces/black-forest-labs/FLUX.1-schnell","site":"huggingface.co","about":"FLUX.1 schnell is Black Forest Labs’ fast text-to-image model. The weights are on Hugging Face, and an official Space demo is public.","start":[{"title":"Open the demo Space","detail":"Type a prompt and generate."},{"title":"Run it yourself","detail":"Download the weights from the model page if you want local use."}],"limits":["The repository is marked gated, so downloading can require accepting terms."],"tags":["open weights","text to image","demo","apache"]},{"id":"ideogram","name":"Ideogram","maker":"Ideogram","category":"Images","type":"Web app","summary":"Image generator known for readable text in pictures.","price":"Check site","priceNote":"The pricing page lists plans and credits; a free tier was not confirmed.","signup":"Unverified.","api":"Yes, API rates are listed on the pricing page","url":"https://ideogram.ai","site":"ideogram.ai","about":"Ideogram makes images from text and offers tools for logos, memes, consistent characters and image-to-SVG.","start":[{"title":"Open ideogram.ai","detail":"Create an account if asked."},{"title":"Generate","detail":"Try a poster or logo prompt to test text rendering."}],"limits":["Check current plan limits on the pricing page."],"tags":["images","text in images","logo","design"]},{"id":"runway","name":"Runway","maker":"Runway","category":"Video","type":"Web app","summary":"Hosted video generation and editing.","price":"Freemium","priceNote":"The pricing page lists a Free plan at $0/month, “Free forever”, with 125 one-time credits.","signup":"Account needed to use the app.","api":"Yes, an API is listed","url":"https://runwayml.com","site":"runway.com","about":"Runway is a creative workspace for video, image and audio models, including text-to-video. runwayml.com redirects to runway.com.","start":[{"title":"Open Runway","detail":"Sign up and start on the Free plan."},{"title":"Try text to video","detail":"Write a short scene description and generate."}],"limits":["The Free plan’s 125 credits are one-time."],"tags":["video","text to video","editing"]},{"id":"pika","name":"Pika","maker":"Pika","category":"Video","type":"Web app","summary":"Hosted tool for generating and editing short videos.","price":"Freemium","priceNote":"The pricing page lists Free, Starter, Creator and Fancy plans; the Free plan says “Start free”.","signup":"Unverified.","api":"Not verified","url":"https://pika.art","site":"pika.art","about":"Pika generates and edits short video clips from prompts and images.","start":[{"title":"Open pika.art","detail":"Start free."},{"title":"Generate a clip","detail":"Use a prompt or an image to make a short video."}],"limits":["The Free plan includes a small number of generations."],"tags":["video","short clips","editing"]},{"id":"kling","name":"Kling AI","maker":"Kuaishou","category":"Video","type":"Web app","summary":"Hosted video and image generator.","price":"Check site","priceNote":"Pricing was not confirmed from the official site.","signup":"Unverified.","api":"Listed on the site; terms not checked","url":"https://kling.ai","site":"kling.ai","about":"Kling AI offers text-to-video, image-to-video, video editing, image generation and motion control. klingai.com redirects to kling.ai.","start":[{"title":"Open kling.ai","detail":"Choose Try Now."},{"title":"Pick a mode","detail":"Start with text-to-video or image-to-video."}],"limits":["Check current credit and plan limits on the site."],"tags":["video","text to video","image to video"]},{"id":"elevenlabs","name":"ElevenLabs","maker":"ElevenLabs","category":"Voice & Music","type":"Web app","summary":"Voice generation, speech-to-text and sound tools.","price":"Freemium","priceNote":"The pricing page lists a Free plan at $0/mo, plus paid plans.","signup":"Account needed.","api":"Yes, ElevenAPI","url":"https://elevenlabs.io","site":"elevenlabs.io","about":"ElevenLabs generates speech and voice clones, and offers speech-to-text, sound effects and voice design.","start":[{"title":"Open ElevenLabs","detail":"Create a free account."},{"title":"Try text to speech","detail":"Paste a short script and pick a voice."}],"limits":["Commercial use needs a paid plan, according to the pricing page."],"tags":["voice","text to speech","voiceover","audio"]},{"id":"suno","name":"Suno","maker":"Suno","category":"Voice & Music","type":"Web app","summary":"Music generator that makes songs from text prompts.","price":"Freemium","priceNote":"The pricing page lists a Free plan at $0/month, “Free forever”, with 50 song credits per day.","signup":"Account needed.","api":"Not verified","url":"https://suno.com","site":"suno.com","about":"Suno turns an idea or lyrics into a full song with vocals and music.","start":[{"title":"Open suno.com","detail":"Join for free."},{"title":"Describe a song","detail":"Write the style and topic, then generate."}],"limits":["The Free plan gives 50 song credits per day."],"tags":["music","songs","audio","creator"]},{"id":"capcut","name":"CapCut","maker":"ByteDance","category":"Creators & Design","type":"Web app","summary":"Video editor with AI captions and effects.","price":"Freemium","priceNote":"The pricing page lists a Free plan with basic editing tools and free templates, plus paid plans.","signup":"Unverified.","api":"Not verified","url":"https://www.capcut.com","site":"capcut.com","about":"CapCut is a video editor for short-form content, with templates, captions and AI effects.","start":[{"title":"Open CapCut","detail":"Start a new project in the web editor."},{"title":"Edit a clip","detail":"Upload footage, add captions, and export."}],"limits":["Some templates and features are paid."],"tags":["video editing","captions","short-form","templates"]},{"id":"canva","name":"Canva","maker":"Canva","category":"Creators & Design","type":"Web app","summary":"Design app with AI image and writing features.","price":"Freemium","priceNote":"The pricing page compares Free, Pro, Business and Enterprise plans.","signup":"Account needed.","api":"Not verified","url":"https://www.canva.com","site":"canva.com","about":"Canva is a design app for social posts, presentations and documents, with built-in AI image and writing tools.","start":[{"title":"Open Canva","detail":"Sign up for the Free plan."},{"title":"Start from a template","detail":"Pick a format and edit it."}],"limits":["Some assets and AI features need a paid plan."],"tags":["design","social posts","presentations","templates"]},{"id":"napkin","name":"Napkin","maker":"Napkin","category":"Creators & Design","type":"Web app","summary":"Turns text into diagrams and visuals.","price":"Freemium","priceNote":"The pricing page lists “Free Forever” at $0 with 500 AI credits per week, plus paid plans.","signup":"Account needed.","api":"Not verified","url":"https://www.napkin.ai","site":"napkin.ai","about":"Napkin turns notes and text into diagrams, charts and visuals you can export.","start":[{"title":"Open napkin.ai","detail":"Choose Get Napkin Free."},{"title":"Paste text","detail":"Paste a paragraph and pick a visual style."}],"limits":["Free AI credits are limited per week."],"tags":["diagrams","visuals","whiteboard","presentations"]},{"id":"notebooklm","name":"NotebookLM","maker":"Google","category":"Research & Docs","type":"Web app","summary":"Notebook for asking questions about documents you upload.","price":"Check site","priceNote":"Pricing was not confirmed from the official site.","signup":"Google Account.","api":"Not verified","url":"https://notebooklm.google","site":"notebook.google","about":"NotebookLM, now presented as Gemini Notebook, is a research partner grounded in files you upload. It can turn them into slide decks, mind maps, audio overviews and video overviews.","start":[{"title":"Open NotebookLM","detail":"Sign in with a Google Account."},{"title":"Add sources","detail":"Upload documents, then ask questions about them."}],"limits":["Answers are grounded in the sources you add."],"tags":["research","documents","notes","study"]},{"id":"openrouter","name":"OpenRouter","maker":"OpenRouter","category":"APIs & Models","type":"API","summary":"One API for many model providers, with some models priced at zero.","price":"Freemium","priceNote":"Pay as you go. Its public models list included models with zero prompt and completion prices, and free models are rate-limited.","signup":"Account and API key needed.","api":"Yes, this is an API","url":"https://openrouter.ai/models?q=free","site":"openrouter.ai","about":"OpenRouter routes requests to many model providers through one API. Some models are listed at zero cost, which makes it a common way to try models for free.","start":[{"title":"Open the free models list","detail":"Use the official link to see models priced at zero."},{"title":"Create an API key","detail":"Sign up, make a key, and call a free model from your app."}],"limits":["Free models are rate-limited.","Paid models are billed by usage."],"tags":["api","free models","developers","router"],"finnPick":true},{"id":"huggingface","name":"Hugging Face","maker":"Hugging Face","category":"APIs & Models","type":"Model hub","summary":"Hub for open models, datasets and demos.","price":"Free","priceNote":"Listed as free in the reference catalog.","signup":"Browsing is open; some downloads need an account.","api":"Yes, inference providers","url":"https://huggingface.co","site":"huggingface.co","about":"Hugging Face is the main public hub for open model files, datasets and Spaces demos.","start":[{"title":"Open Hugging Face","detail":"Browse models or Spaces."},{"title":"Try a demo","detail":"Open a Space to test a model in the browser."}],"limits":["Each model has its own licence."],"tags":["open models","datasets","demos","spaces"]}];
  var CATEGORIES = ["Chat", "Images", "Video", "Voice & Music", "Creators & Design", "Research & Docs", "APIs & Models"];
  var PRICES = ["All", "Free", "Freemium", "Check site"];
  var VIEWS = ["All tools", "Finn’s picks", "Saved"];
  var PROFILE = "https://x.com/FinnnonX";
  var FOLLOW = "https://x.com/intent/follow?screen_name=FinnnonX";
  try { localStorage.removeItem("finnn_unlocked"); } catch (e) {}
  var SAVE_KEY = "finnn_saved";

  function $(id) { return document.getElementById(id); }
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var saved = [];
  try { saved = JSON.parse(ls(SAVE_KEY) || "[]"); if (!Array.isArray(saved)) saved = []; } catch (e) { saved = []; }

  var state = { query: "", category: "All", price: "All", view: "All tools" };

  /* ---------------- Gate (required on every visit / reload) ---------------- */
  var gate = $("gate"), app = $("app"), followBtn = $("follow-btn"), unlockBtn = $("unlock-btn");
  var gateStatus = $("gate-status");
  var unlocked = false; // in-memory only: never remembered across loads
  var followClicked = false, followAt = 0, leftTab = false, returned = false, fallbackDone = false;

  function isUnlocked() { return unlocked; }

  function setStatus(text) {
    
    gateStatus.textContent = text || "";
    gateStatus.hidden = !text;
  }

  function lock() {
    unlocked = false;
    document.documentElement.classList.remove("is-unlocked");
    $("main").innerHTML = "";
    followClicked = false; followAt = 0; leftTab = false; returned = false; fallbackDone = false;
    unlockBtn.disabled = true;
    unlockBtn.classList.add("btn-muted");
    unlockBtn.classList.remove("is-ready");
    setStatus("");
  }

  function checkReady() {
    if (!followClicked || !unlockBtn.disabled) return;
    var elapsed = Date.now() - followAt;
    var cameBack = leftTab && returned;
    if ((elapsed >= 4000 && cameBack) || (elapsed >= 8000 && fallbackDone)) {
      unlockBtn.disabled = false;
      unlockBtn.classList.remove("btn-muted");
      unlockBtn.classList.add("is-ready");
      setStatus("Thank you. Tap “I’ve followed — Open Directory” to continue.");
    } else if (cameBack && elapsed < 4000) {
      setTimeout(checkReady, 4000 - elapsed + 20);
    }
  }

  function markLeft() { if (followClicked) leftTab = true; }
  function markBack() {
    if (!followClicked) return;
    if (leftTab) returned = true;
    checkReady();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") markLeft(); else markBack();
  });
  window.addEventListener("blur", markLeft);
  window.addEventListener("focus", markBack);
  window.addEventListener("pagehide", markLeft);
  window.addEventListener("pageshow", function (e) {
    // Restored from the back/forward cache: lock again so every entry goes through the gate.
    if (e.persisted) { lock(); window.scrollTo(0, 0); }
    else markBack();
  });

  followBtn.addEventListener("click", function () {
    if (followClicked) return;
    followClicked = true;
    followAt = Date.now();
    setStatus("Waiting for follow — follow @FinnnonX on X, then return here.");
    setTimeout(checkReady, 4050);
    setTimeout(function () { fallbackDone = true; checkReady(); }, 8050);
  });

  unlockBtn.addEventListener("click", function () {
    if (unlockBtn.disabled) return;
    unlocked = true;
    document.documentElement.classList.add("is-unlocked");
    app.classList.add("fade-in");
    setStatus("");
    render(); // routes to the current hash (e.g. #tool/...) or the directory
    window.scrollTo(0, 0);
    var m = $("main"); if (m) m.focus({ preventScroll: true });
  });

  /* ---------------- Routing ---------------- */
  function currentTool() {
    var h = location.hash || "";
    var m = h.match(/^#tool\/([^\/?#]+)/);
    if (!m) return null;
    var id = decodeURIComponent(m[1]);
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i];
    return undefined; // not found
  }

  window.addEventListener("hashchange", function () {
    if (!isUnlocked()) return;
    render();
    window.scrollTo(0, 0);
  });

  /* ---------------- Save ---------------- */
  function toggleSave(id) {
    var i = saved.indexOf(id);
    if (i >= 0) saved.splice(i, 1); else saved.push(id);
    lsSet(SAVE_KEY, JSON.stringify(saved));
  }

  /* ---------------- Filtering ---------------- */
  function countOf(cat) {
    var n = 0;
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].category === cat) n++;
    return n;
  }
  function pickCount() { return TOOLS.filter(function (t) { return t.finnPick; }).length; }

  function results() {
    var q = state.query.trim().toLowerCase();
    return TOOLS.filter(function (t) {
      if (state.category !== "All" && t.category !== state.category) return false;
      if (state.price !== "All" && t.price !== state.price) return false;
      if (state.view === "Saved" && saved.indexOf(t.id) < 0) return false;
      if (state.view === "Finn’s picks" && !t.finnPick) return false;
      if (!q) return true;
      var hay = [t.name, t.maker, t.category, t.summary, t.about, t.tags.join(" "), t.type].join(" ").toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    });
  }
  function filtersActive() {
    return !!(state.query.trim() || state.category !== "All" || state.price !== "All" || state.view !== "All tools");
  }
  function reset() { state = { query: "", category: "All", price: "All", view: "All tools" }; renderDirectory(true); }

  /* ---------------- Templates ---------------- */
  function badges(t) {
    return '<div class="badges">' +
      '<span class="badge' + (t.price === "Free" ? " badge-solid" : "") + '">' + esc(t.price) + '</span>' +
      '<span class="badge">' + esc(t.type) + '</span>' +
      '</div>';
  }

  function card(t) {
    var isSaved = saved.indexOf(t.id) >= 0;
    return '<article class="card' + (t.featured ? " card-featured" : "") + '">' +
      '<div class="card-top"><span class="eyebrow">' + esc(t.category) + '</span>' +
      (t.featured ? '<span class="eyebrow pick">Featured · Finn’s pick</span>' : t.finnPick ? '<span class="eyebrow pick">Finn’s pick</span>' : "") + '</div>' +
      '<h3><a href="#tool/' + esc(t.id) + '">' + esc(t.name) + '</a></h3>' +
      '<p class="maker">by ' + esc(t.maker) + '</p>' +
      '<p class="desc">' + esc(t.summary) + '</p>' +
      badges(t) +
      '<div class="card-actions">' +
      '<a class="btn btn-quiet btn-sm" href="#tool/' + esc(t.id) + '">Details</a>' +
      '<button type="button" class="btn btn-sm ' + (isSaved ? "btn-saved" : "btn-quiet") + '" data-save="' + esc(t.id) + '" aria-pressed="' + isSaved + '">' + (isSaved ? "Saved" : "Save") + '</button>' +
      '</div></article>';
  }

  function seg(name, options, value, labels) {
    return '<div class="seg" role="group" aria-label="' + esc(name) + '">' + options.map(function (o, i) {
      return '<button type="button" data-' + name + '="' + esc(o) + '" aria-pressed="' + (o === value) + '">' + esc(labels ? labels[i] : o) + '</button>';
    }).join("") + '</div>';
  }

  function resultsHTML() {
    var r = results();
    var head = '<div class="results-head"><h2>' + r.length + (r.length === 1 ? " tool" : " tools") +
      (saved.length ? ' <span class="meta">· ' + saved.length + ' saved</span>' : "") + '</h2>' +
      (filtersActive() ? '<button type="button" class="linkbtn" data-reset>Clear filters</button>' : "") + '</div>';
    if (!r.length) {
      var msg = state.view === "Saved" && !saved.length
        ? "You have not saved any tools yet. Use Save on a tool to keep it in your shortlist."
        : "Nothing matches these filters.";
      return head + '<div class="empty"><p>' + msg + '</p><button type="button" class="btn btn-quiet btn-sm" data-reset>Show all tools</button></div>';
    }
    return head + '<div class="grid">' + r.map(card).join("") + '</div>';
  }

  var directoryBuilt = false;
  var directoryBound = false;
  var mainClickBound = false;

  function renderDirectory(full) {
    var main = $("main");
    document.title = "Finnn Studio — Curated AI Tools by @FinnnonX";
    if (!directoryBuilt || full) {
      main.innerHTML =
        '<section class="masthead">' +
          '<figure class="frame frame-md"><img src="assets/finn-portrait.jpg" alt="Finn’s black-and-white portrait in a suit, standing in front of a chain-link fence" width="400" height="400"></figure>' +
          '<div class="masthead-copy">' +
            '<p class="eyebrow">AI Tools Directory</p>' +
            '<h1>Finnn Studio</h1>' +
            '<p class="tagline">Curated AI tools for chat, images, video, voice and building</p>' +
            '<p class="byline">Curated by Finn · <a href="' + PROFILE + '" target="_blank" rel="noopener noreferrer">@FinnnonX</a> · Building with AI · ' + TOOLS.length + ' tools · checked 19 Dec 2026</p>' +
          '</div>' +
        '</section>' +
        '<section class="controls" aria-label="Browse the directory">' +
          '<div class="search' + (state.query ? " has-text" : "") + '" id="search-box">' +
            '<label class="eyebrow" for="q">Search</label>' +
            '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>' +
            '<input id="q" type="search" autocomplete="off" placeholder="Search by name, maker, use or tag, e.g. free images" value="' + esc(state.query) + '">' +
            '<button type="button" class="clear" id="q-clear" aria-label="Clear search">×</button>' +
          '</div>' +
          '<div class="chips" id="chips" role="group" aria-label="Categories"></div>' +
          '<div class="filters" id="filters"></div>' +
        '</section>' +
        '<section id="results" aria-live="polite"></section>' +
        '<section class="notes"><h2>How this list is put together</h2><ul>' +
          '<li>Every tool links to its official website.</li>' +
          '<li>“Free” is used only when the official page or the reference catalog states it. “Freemium” means a free plan plus paid plans.</li>' +
          '<li>“Check site” means the price was not confirmed, so read the tool’s own pricing page.</li>' +
          '<li>Tools marked “Finn’s pick” are ones Finn has shared on X.</li>' +
        '</ul></section>';
      directoryBuilt = true;
      if (!directoryBound) { bindDirectory(); directoryBound = true; }
    }
    renderChips();
    renderFilters();
    $("results").innerHTML = resultsHTML();
  }

  function renderChips() {
    var all = ["All"].concat(CATEGORIES);
    $("chips").innerHTML = all.map(function (c) {
      var n = c === "All" ? TOOLS.length : countOf(c);
      return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (state.category === c) + '">' +
        esc(c === "All" ? "All categories" : c) + ' <span class="n">' + n + '</span></button>';
    }).join("");
  }
  function renderFilters() {
    $("filters").innerHTML =
      seg("price", PRICES, state.price, ["Any price", "Free", "Freemium", "Check site"]) +
      seg("view", VIEWS, state.view);
  }
  function refreshResults() {
    $("results").innerHTML = resultsHTML();
    $("search-box").classList.toggle("has-text", !!state.query);
  }

  function bindDirectory() {
    var q = $("q");
    q.addEventListener("input", function () { state.query = q.value; refreshResults(); });
    $("q-clear").addEventListener("click", function () { state.query = ""; q.value = ""; refreshResults(); q.focus(); });
  }

  function onMainClick(e) {
    var el = e.target.closest("button, a");
    if (!el) return;
    if (el.hasAttribute("data-cat")) { state.category = el.getAttribute("data-cat"); renderChips(); refreshResults(); return; }
    if (el.hasAttribute("data-price")) { state.price = el.getAttribute("data-price"); renderFilters(); refreshResults(); return; }
    if (el.hasAttribute("data-view")) { state.view = el.getAttribute("data-view"); renderFilters(); refreshResults(); return; }
    if (el.hasAttribute("data-reset")) { reset(); return; }
    if (el.hasAttribute("data-save")) {
      var id = el.getAttribute("data-save");
      toggleSave(id);
      if (directoryBuilt && $("results") && !el.hasAttribute("data-detail-save")) {
        if (state.view === "Saved") refreshResults();
        else {
          var now = saved.indexOf(id) >= 0;
          el.textContent = now ? "Saved" : "Save";
          el.setAttribute("aria-pressed", String(now));
          el.classList.toggle("btn-saved", now);
          el.classList.toggle("btn-quiet", !now);
          var h = $("results").querySelector(".results-head h2");
          if (h) h.innerHTML = results().length + (results().length === 1 ? " tool" : " tools") + (saved.length ? ' <span class="meta">· ' + saved.length + ' saved</span>' : "");
        }
      } else if (el.hasAttribute("data-detail-save")) {
        renderDetail(currentTool());
      }
    }
  }

  /* ---------------- Detail ---------------- */
  var detailBound = false;
  function renderDetail(t) {
    var main = $("main");
    directoryBuilt = false;
    if (!t) {
      document.title = "Tool not found — Finnn Studio";
      main.innerHTML = '<div class="detail-bar"><nav class="crumb" aria-label="Breadcrumb"><a href="#">Directory</a></nav><a class="btn btn-quiet btn-sm" href="#">Back to directory</a></div>' +
        '<div class="empty" style="margin-top:32px"><p>This tool is not in the directory.</p></div>';
      return;
    }
    document.title = t.name + " — Finnn Studio";
    var isSaved = saved.indexOf(t.id) >= 0;
    var related = TOOLS.filter(function (x) { return x.category === t.category && x.id !== t.id; });
    var priceLine = (t.price === "Check site" ? "Check the official site. " : t.price + ". ") + t.priceNote;

    main.innerHTML =
      '<div class="detail-bar">' +
        '<nav class="crumb" aria-label="Breadcrumb"><a href="#">Directory</a><span aria-hidden="true">/</span><span class="crumb-current">' + esc(t.name) + '</span></nav>' +
        '<a class="btn btn-quiet btn-sm" href="#">← Back to directory</a>' +
      '</div>' +
      '<header class="detail-head fade-in">' +
        '<div class="title-col">' +
          '<p class="eyebrow">' + esc(t.category) + ' · ' + esc(t.type) + '</p>' +
          '<h1>' + esc(t.name) + '</h1>' +
          '<div class="badges">' +
            '<span class="badge">' + esc(t.category) + '</span>' +
            '<span class="badge badge-solid">' + esc(t.price) + '</span>' +
            (t.featured ? '<span class="badge badge-ink">Featured</span>' : "") +
            (t.finnPick ? '<span class="badge' + (t.featured ? " badge-solid" : " badge-ink") + '">Finn’s pick</span>' : "") +
          '</div>' +
          '<p class="summary">' + esc(t.summary) + '</p>' +
          '<p class="byline">by ' + esc(t.maker) + ' · ' + esc(t.site) + '</p>' +
        '</div>' +
        '<div class="detail-actions">' +
          '<a class="btn btn-primary" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">Open ' + esc(t.name) + ' <span aria-hidden="true">↗</span></a>' +
          '<button type="button" class="btn ' + (isSaved ? "btn-saved" : "btn-quiet") + '" data-save="' + esc(t.id) + '" data-detail-save aria-pressed="' + isSaved + '">' + (isSaved ? "Saved" : "Save tool") + '</button>' +
        '</div>' +
      '</header>' +
      '<div class="detail-body">' +
        '<div>' +
          '<section class="block"><h2>About</h2><p>' + esc(t.about) + '</p></section>' +
          '<section class="block"><h2>How to start</h2><ol class="steps-list">' + t.start.map(function (s) {
            return '<li><div><div class="st">' + esc(s.title) + '</div>' + (s.detail ? '<div class="sd">' + esc(s.detail) + '</div>' : "") + '</div></li>';
          }).join("") + '</ol></section>' +
          '<section class="block"><h2>Limitations</h2><ul class="limits">' + t.limits.concat(["Prices, free tiers and sign-up rules change. Always check the official page before you rely on a tool."]).map(function (l) {
            return '<li>' + esc(l) + '</li>';
          }).join("") + '</ul></section>' +
        '</div>' +
        '<aside>' +
          '<section class="block"><h2>Visit</h2><a class="visit" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer"><span class="vt"><span>Open ' + esc(t.name) + '</span><span aria-hidden="true">↗</span></span><span class="vs">' + esc(t.site) + '</span></a></section>' +
          '<section class="block"><h2>At a glance</h2><table class="glance"><tbody>' +
            row("Type", t.type) + row("Made by", t.maker) + row("Category", t.category) + row("Price", priceLine) +
            row("Sign-up", t.signup) + row("API", t.api) + (t.glance ? t.glance.map(function (g) { return row(g[0], g[1]); }).join("") : "") + row("Checked", t.checked || "19 Dec 2026, against the official site and the reference catalog") +
          '</tbody></table>' +
          (t.tags && t.tags.length ? '<div class="tags" style="margin-top:14px">' + t.tags.map(function (g) { return '<span class="tag">' + esc(g) + '</span>'; }).join("") + '</div>' : "") +
          '</section>' +
        '</aside>' +
      '</div>' +
      (related.length ? '<section class="related"><h2>More in ' + esc(t.category) + '</h2><div class="grid">' + related.map(function (x) {
        return '<a class="rcard" href="#tool/' + esc(x.id) + '"><span class="eyebrow">' + esc(x.category) + (x.finnPick ? ' · Finn’s pick' : "") + '</span><h3>' + esc(x.name) + '</h3><p>' + esc(x.summary) + '</p></a>';
      }).join("") + '</div></section>' : "");
  }
  function row(k, v) { return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(v) + '</td></tr>'; }

  function render() {
    if (!isUnlocked()) return;
    var t = currentTool();
    if (t === null) renderDirectory(true);
    else renderDetail(t);
  }

  // Brand links in the top bar: go back to directory
  document.querySelectorAll('.app .brand[href="#"]').forEach(function () {});

  $("main").addEventListener("click", onMainClick);
  mainClickBound = true;
  render();
})();
