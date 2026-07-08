/* =====================================================
   DAILY NEWS SUMMARIZER — script.js
   Vanilla JS only. Talks to the existing Flask backend
   at POST /summarize — request/response contract is
   NOT modified here.
   ===================================================== */

(() => {
  "use strict";

  /* -----------------------------------------------------
     THEME (dark / light, persisted in localStorage)
     ----------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const THEME_KEY = "dns-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", theme === "light");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      applyTheme(saved);
      return;
    }
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(prefersLight ? "light" : "dark");
  }

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  initTheme();

  /* -----------------------------------------------------
     MOBILE NAV DRAWER
     ----------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    mobileNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!mobileNav.classList.contains("is-open"));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (!mobileNav.classList.contains("is-open")) return;
    if (mobileNav.contains(e.target) || menuToggle.contains(e.target)) return;
    setMenu(false);
  });

  /* -----------------------------------------------------
     HERO WIRE-FEED CANVAS BACKGROUND
     A quiet field of drifting "signal" dots connected by
     faint lines when close — reads as a transmission/wire
     network rather than generic particles.
     ----------------------------------------------------- */
  const canvas = document.getElementById("wireCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function initParticles() {
    const count = Math.min(70, Math.floor(canvas.offsetWidth / 18));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }

  function getAccentColor() {
    const theme = root.getAttribute("data-theme");
    return theme === "light" ? "30,111,224" : "94,200,242";
  }

  function drawFrame() {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    ctx.clearRect(0, 0, w, h);
    const rgb = getAccentColor();

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(${rgb},${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      ctx.fillStyle = `rgba(${rgb},0.75)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    });

    animId = requestAnimationFrame(drawFrame);
  }

  function startWireField() {
    resizeCanvas();
    initParticles();
    if (animId) cancelAnimationFrame(animId);
    if (!reduceMotion) drawFrame();
    else drawFrame(); // draw a single static frame
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  startWireField();

  /* -----------------------------------------------------
     TRENDING NEWS
     Uses placeholder data (no News API key configured).
     Swap `fetchTrending()` for a real API call if/when a
     key is available — shape is documented below.
     ----------------------------------------------------- */
  const trendingGrid = document.getElementById("trendingGrid");
  const refreshBtn = document.getElementById("refreshBtn");
  const refreshStatus = document.getElementById("refreshStatus");
  const tickerTrack = document.getElementById("tickerTrack");

  const PLACEHOLDER_ARTICLES = [
    {
      headline: "Global markets steady as central banks hold rates",
      category: "Markets",
      source: "Reuters",
      time: "12m ago",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=60",
      url: "https://www.reuters.com/markets/",
    },
    {
      headline: "Researchers unveil breakthrough in battery longevity",
      category: "Technology",
      source: "Ars Technica",
      time: "38m ago",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=60",
      url: "https://arstechnica.com/science/",
    },
    {
      headline: "Coastal cities accelerate flood-defense spending",
      category: "Climate",
      source: "The Guardian",
      time: "1h ago",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=60",
      url: "https://www.theguardian.com/environment/climate-crisis",
    },
    {
      headline: "Season opener draws record streaming audience",
      category: "Sports",
      source: "ESPN",
      time: "2h ago",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=60",
      url: "https://www.espn.com/",
    },
    {
      headline: "New study links sleep patterns to long-term focus",
      category: "Health",
      source: "NPR Health",
      time: "3h ago",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=60",
      url: "https://www.npr.org/sections/health-shots/",
    },
    {
      headline: "Regional airline network expands low-cost routes",
      category: "Business",
      source: "Bloomberg",
      time: "4h ago",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=60",
      url: "https://www.bloomberg.com/industries/transportation",
    },
  ];

  // Note: these are placeholder demo links to each outlet's section page,
  // not the exact source article (there isn't one — the headlines above
  // are sample data). Once a real News API key is wired into
  // fetchTrending(), each card's `url` will be the article's real link.

  const TOPICS = ["All", "Markets", "Technology", "Climate", "Sports", "Health", "Business"];

  let activeTopic = "All";
  const trendingTopicsEl = document.getElementById("trendingTopics");

  function renderTrendingTopics() {
    trendingTopicsEl.innerHTML = TOPICS.map(
      (topic) =>
        `<button type="button" class="topic-chip${topic === activeTopic ? " is-active" : ""}" data-topic="${topic}">${topic}</button>`
    ).join("");

    trendingTopicsEl.querySelectorAll(".topic-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeTopic = chip.dataset.topic;
        renderTrendingTopics();
        renderTrending(
          activeTopic === "All"
            ? PLACEHOLDER_ARTICLES
            : PLACEHOLDER_ARTICLES.filter((a) => a.category === activeTopic)
        );
      });
    });
  }

  function renderTrending(articles) {
    trendingGrid.innerHTML = "";
    articles.forEach((a, i) => {
      const card = document.createElement("article");
      card.className = "news-card";
      card.style.animationDelay = `${i * 70}ms`;
      card.innerHTML = `
        <div class="news-card__image" style="background-image:url('${a.image}')">
          <span class="news-card__category">${a.category}</span>
        </div>
        <div class="news-card__body">
          <h3 class="news-card__headline">${a.headline}</h3>
          <a class="news-card__read" href="${a.url}" target="_blank" rel="noopener">
            Read more
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <div class="news-card__meta">
            <span>${a.source}</span>
            <span>${a.time}</span>
          </div>
        </div>`;
      trendingGrid.appendChild(card);
    });

    // build the hero ticker strip from the same headlines
    tickerTrack.innerHTML = articles
      .map((a) => `<span>●</span>${a.headline}`)
      .join('<span style="margin:0 24px;color:var(--text-3)">/</span>');
  }

  function fetchTrending() {
    // Placeholder feed. To go live, replace this with a real
    // News API call, e.g.:
    //   fetch(`https://newsapi.org/v2/top-headlines?apiKey=YOUR_KEY`)
    //     .then(r => r.json()).then(data => renderTrending(mapToCards(data.articles)))
    const source =
      activeTopic === "All"
        ? PLACEHOLDER_ARTICLES
        : PLACEHOLDER_ARTICLES.filter((a) => a.category === activeTopic);
    renderTrending(source);
    refreshStatus.textContent = `Last updated at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  }

  refreshBtn.addEventListener("click", fetchTrending);
  renderTrendingTopics();
  fetchTrending();

  // auto-refresh every 5 minutes
  setInterval(fetchTrending, 5 * 60 * 1000);

  /* -----------------------------------------------------
     SUMMARIZER
     ----------------------------------------------------- */
  const articleInput = document.getElementById("articleInput");
  const inputStats = document.getElementById("inputStats");
  const summarizeBtn = document.getElementById("summarizeBtn");
  const clearBtn = document.getElementById("clearBtn");
  const copyBtn = document.getElementById("copyBtn");
  const outputBody = document.getElementById("outputBody");
  const dispatchStamp = document.getElementById("dispatchStamp");
  const errorMsg = document.getElementById("errorMsg");

  const WORDS_PER_MINUTE = 200;
  let selectedTopic = null;

  // Short original sample articles so the user can try the summarizer
  // instantly without hunting for a real article to paste.
  const SAMPLE_ARTICLES = {
    Technology:
      "A team of engineers has unveiled a new class of solid-state battery that charges to eighty percent capacity in under ten minutes while lasting more than twice as many cycles as current lithium-ion cells. The design replaces the liquid electrolyte with a ceramic layer, which the team says eliminates the fire risk associated with older battery chemistries. Early prototypes have already been tested in small electric vehicles, and the company expects to begin limited production within two years, pending further safety certification and a scale-up of manufacturing capacity.",
    Markets:
      "Stock indices closed mostly flat on Wednesday after the central bank held interest rates steady for a third consecutive meeting, matching analyst expectations. Officials signaled that further cuts remain possible later in the year if inflation continues to ease, but stopped short of committing to a timeline. Bond yields dipped slightly following the announcement, while the currency held its ground against a basket of major peers. Traders are now turning their attention to upcoming corporate earnings for clearer signals on consumer spending.",
    Sports:
      "The home team completed a dramatic late comeback on Tuesday night, scoring twice in the final ten minutes to overturn a two-goal deficit and secure a place in the semifinals. The turnaround was sparked by a substitution at halftime that shifted the team's shape and gave its forwards more room to operate. Fans who had begun filing toward the exits rushed back to their seats as the equalizer went in, and the winning goal arrived just three minutes later amid scenes of wild celebration.",
    Health:
      "A large multi-year study has found a consistent link between irregular sleep schedules and reduced attention span, even when total sleep duration stays the same. Researchers tracked several thousand adults using wearable sensors and found that those who went to bed at inconsistent times scored measurably lower on focus tests than participants with steady routines. The authors say the findings suggest that sleep consistency, not just quantity, deserves more attention in public health guidance, though they caution that more work is needed to establish cause and effect.",
    Climate:
      "Several coastal cities have announced expanded budgets for flood barriers and drainage upgrades after a review found that current infrastructure would struggle to cope with projected sea-level rise over the next three decades. The plans include raising key roads, restoring wetlands that act as natural buffers, and installing pumps in low-lying neighborhoods most prone to flooding. Officials acknowledged the projects will take years to complete and said funding will be phased in gradually, with the most vulnerable areas prioritized first.",
    Business:
      "A regional airline has announced plans to add a dozen new low-cost routes over the next year, betting on continued demand for budget travel between mid-sized cities that larger carriers have overlooked. The expansion will require the airline to lease several additional aircraft and hire hundreds of new staff. Analysts note that fuel costs and airport fees remain a risk to the strategy, but the company says its smaller-plane model keeps operating costs low enough to stay profitable even on routes with modest passenger volumes.",
  };

  const summaryTopicsEl = document.getElementById("summaryTopics");

  function renderSummaryTopics() {
    summaryTopicsEl.innerHTML = Object.keys(SAMPLE_ARTICLES)
      .map(
        (topic) =>
          `<button type="button" class="topic-chip${topic === selectedTopic ? " is-active" : ""}" data-topic="${topic}">${topic}</button>`
      )
      .join("");

    summaryTopicsEl.querySelectorAll(".topic-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedTopic = chip.dataset.topic;
        articleInput.value = SAMPLE_ARTICLES[selectedTopic];
        updateInputStats();
        clearError();
        resetOutput();
        renderSummaryTopics();
      });
    });
  }

  renderSummaryTopics();

  function updateInputStats() {
    const text = articleInput.value.trim();
    const words = text.length ? text.split(/\s+/).length : 0;
    const chars = articleInput.value.length;
    const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE)) || 0;
    inputStats.textContent = text.length
      ? `${words} words · ${chars} characters · ~${minutes} min read`
      : `0 words · 0 characters · ~0 min read`;
  }

  articleInput.addEventListener("input", updateInputStats);
  updateInputStats();

  function setLoading(isLoading) {
    summarizeBtn.classList.toggle("is-loading", isLoading);
    summarizeBtn.disabled = isLoading;
  }

  function showError(message) {
    errorMsg.textContent = message;
    errorMsg.hidden = false;
  }

  function clearError() {
    errorMsg.hidden = true;
    errorMsg.textContent = "";
  }

  // "Dispatch" reveal: prints the summary out character by
  // character, like text arriving over a wire — the page's
  // signature moment.
  function revealSummary(text) {
    outputBody.classList.add("is-dispatch");
    outputBody.innerHTML = "";
    const cursor = document.createElement("span");
    cursor.className = "cursor";

    let i = 0;
    const speed = text.length > 400 ? 4 : 12; // ms per character, faster for long text
    const textNode = document.createTextNode("");
    outputBody.appendChild(textNode);
    outputBody.appendChild(cursor);

    function tick() {
      if (i < text.length) {
        textNode.textContent += text.charAt(i);
        i++;
        outputBody.scrollTop = outputBody.scrollHeight;
        setTimeout(tick, speed);
      } else {
        cursor.remove();
        copyBtn.disabled = false;
      }
    }
    tick();
  }

  function resetOutput() {
    outputBody.classList.remove("is-dispatch");
    outputBody.innerHTML = `<p class="desk__placeholder">Your AI-generated summary will appear here, printed fresh off the wire.</p>`;
    dispatchStamp.textContent = "Awaiting input";
    copyBtn.disabled = true;
  }

  async function handleSummarize() {
    const text = articleInput.value.trim();
    clearError();

    if (!text) {
      showError("Paste an article before requesting a summary.");
      return;
    }

    setLoading(true);
    dispatchStamp.textContent = "Filing…";

    try {
      // Backend contract preserved exactly: POST /summarize
      const response = await fetch("http://127.0.0.1:5000/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      const summary = data.summary || data.result || data.text || "";

      if (!summary) {
        throw new Error("No summary was returned.");
      }

      const topicTag = selectedTopic ? `${selectedTopic} · ` : "";
      dispatchStamp.textContent = `${topicTag}Generated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
      revealSummary(summary);
    } catch (err) {
      showError("Couldn't reach the summarizer. Please try again.");
      dispatchStamp.textContent = "Failed";
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  summarizeBtn.addEventListener("click", handleSummarize);

  clearBtn.addEventListener("click", () => {
    articleInput.value = "";
    selectedTopic = null;
    renderSummaryTopics();
    updateInputStats();
    clearError();
    resetOutput();
    articleInput.focus();
  });

  copyBtn.addEventListener("click", async () => {
    const text = outputBody.textContent.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const original = copyBtn.textContent;
      copyBtn.textContent = "✅ Copied";
      setTimeout(() => (copyBtn.textContent = original), 1600);
    } catch {
      showError("Couldn't copy to clipboard.");
    }
  });

  /* -----------------------------------------------------
     FOOTER YEAR
     ----------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();