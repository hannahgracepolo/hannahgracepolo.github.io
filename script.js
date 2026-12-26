const videos = [
  { title: "Raiding the shelf", cover: "raiding-the-shelf", id: "1LrL7QWwlVolU0zk5fq6iiT4gNBE03PgG", group: "The Child Therapist Hub" },
  { title: "Parent check-in", cover: "parent-check-in", id: "1c_PJTJxV0JaZnO1pRUG96JvRazew1KcB", group: "The Child Therapist Hub" },
  { title: "Office tour", cover: "office-tour", id: "1HOWgLbhHbLQcg61W-oSq4QEr-mbGeRyc", group: "The Child Therapist Hub" },
  { title: "Five favorite games", cover: "five-favorite-games", id: "11MEz8NwULC6Q_UHNgeUlYOARxu-_gIOS", group: "The Child Therapist Hub" },
  { title: "Dawn Huebner guest event", cover: "dawn-huebner-guest-event", id: "1M6tJigA3jBJJA5nmPKMXAXsGtKreFeAf", group: "The Child Therapist Hub" },
  { title: "Your best therapist is full", cover: "best-therapist-is-full", id: "15KsaHkB09yKeMwLxixT6OID4fBMX8Csn", group: "Client Care Mastermind" },
  { title: "FAQ sheet story", cover: "faq-sheet-story", id: "1E5BWFr5EgE3zvXDbhiW7Y5moH963e9iT", group: "Client Care Mastermind" },
  { title: "Facebook ad: intake KPIs", cover: "facebook-ad-intake-kpis", id: "1Khftur5YFYExPVzMqtaLx-nJRiQ2Xvq8", group: "Client Care Mastermind" },
  { title: "Your posture is telling your story", cover: "posture-is-telling-your-story", id: "1bhrQvlFiBltFH53H7YO0rBr8HLhQu2vo", group: "Emotive Agility" },
  { title: "You don't need to fix your emotions", cover: "you-dont-need-to-fix", id: "1uXflMR3OVBH8LOEgVEBcVNRF4oWX-SK4", group: "Emotive Agility" },
  { title: "I'm fine", cover: "im-fine", id: "1hqXsTKb9t56KMFXR98Eu5x1OmWbS_hqu", group: "Emotive Agility" },
  { title: "Body language", cover: "body-language", id: "1VoOSJGbDL_7BCkq50VruYijuYiYbDly8", group: "Emotive Agility" },
  { title: "The Midlife Mandate", cover: "the-midlife-mandate", id: "1kx3hgxQDUV0mCnt77fGAXo8Yy9hrfkU0", group: "Midlife reels" },
  { title: "This is Midlife Mandate", cover: "this-is-midlife-mandate", id: "1Le4PI18VeMEOm3BzBMkC6C0YQ0JwdELZ", group: "Midlife reels" },
  { title: "Midlife, but make it fun", cover: "midlife-but-make-it-fun", id: "1wNfTWVi9qe72NpcMJFJx97hBV-cq19k4", group: "Midlife reels" },
  { title: "I almost said no", cover: "i-almost-said-no", id: "1iv1cY8MYZbWWYLxD8Luoz3sz_RvyPA56", group: "Midlife reels" },
  { title: "Wait, this is for you", cover: "wait-this-is-for-you", id: "1kJsX5dlTBQPaszqOPiWpxNMb0bkyKUTD", group: "Midlife reels" },
  { title: "Behind every husband", cover: "behind-every-husband", id: "1eKnfB5LQxq89Gz_4aIrWmqk4rNSbI-oM", group: "Midlife reels" },
  { title: "The Michele Smith", cover: "the-michele-smith", id: "1S_BPtmLG4sfU211cCvpS6JUMFfdE-TpF", group: "Midlife reels" },
  { title: "Where do emotions live in your body?", cover: "where-do-emotions-live-in-your-body", id: "1jcZ3xELosibOSXY621jl1z73gn8kz4HY", group: "Education reels" },
  { title: "Anger is your body's alarm system", cover: "anger-is-your-bodys-alarm-system", id: "1NMRRgezvjEoB4wWt4lcaha20nu9X_2EP", group: "Education reels" },
  { title: "What if your emotions weren't wrong?", cover: "what-if-your-emotions-werent-wrong", id: "1_17YnKPsFuuTdRFi7hK17ZuQ3lwaChlT", group: "Education reels" },
  { title: "Hi, I'm Berit Elizabeth", cover: "hi-im-berit-elizabeth", id: "1VRsFE36duTsPWb7EQ4IjX9EwuBhTwIok", group: "Education reels" },
  { title: "What if your shopping could change a life?", cover: "shopping-change-a-life", id: "1YxzyTfSCW3zNN3ip2oVQY4wKZBy0f9cn", group: "Faith and mission" },
  { title: "Jesus didn't call us to comfort", cover: "jesus-didnt-call-us-to-comfort", id: "16MySxtzeBnKoaapaGu7BQJn1DmqRRqGo", group: "Faith and mission" },
  { title: "One small yes to God", cover: "one-small-yes", id: "1E2lMqj_ivvG0VC5YmexG6IheWOI_wud0", group: "Faith and mission" },
  { title: "Doug Willmore", cover: "doug-willmore", id: "1e6dmBz_Gh99BFBJOzxx_NzrvAYbGbB2_", group: "YouTube Shorts" },
  { title: "Brad Feld", cover: "brad-feld", id: "181ekgAbQPsP05XFpm6vfGnpf928AP2Za", group: "YouTube Shorts" },
  { title: "Before and after walkthrough", cover: "before-and-after-walkthrough", id: "1btnkKCcfCfNnM67sPQGIKlW1zElHFhSS", group: "More edits" },
  { title: "My Cozy Weekend", cover: "my-cozy-weekend", id: "1tBrXZJTjo6LMQMizmjjQt0sBQ2s_1TD0", group: "More edits" },
  { title: "Event video", cover: "event-video", id: "1bdG-nFgsubUUrHCv2r8tNXFPmvZWm8sB", group: "More edits" }
];

const carousels = [
  { title: "OCD in Kids: What It Actually Looks Like in Session", client: "The Child Therapist Hub", prefix: "ocd", slides: [1, 2, 3, 4, 5] },
  { title: "7 Common Mistakes Child Therapists Make With Harm OCD", client: "The Child Therapist Hub", prefix: "harm", slides: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { title: "Books I Actually Recommend to Parents", client: "The Child Therapist Hub", prefix: "books", slides: [1, 2, 3, 4] },
  { title: "School Avoidance: Where to Start", client: "The Child Therapist Hub", prefix: "school", slides: [1, 2, 3, 4, 5] },
  { title: "Therapist Burnout Is Real", client: "The Child Therapist Hub", prefix: "burnout", slides: [1, 2, 3, 4, 5] },
  { title: "5 Exposure Games for Social Anxiety", client: "The Child Therapist Hub", prefix: "games", slides: [1, 2, 3, 4, 5, 6] },
  { title: "What Does Client Conversion Really Mean?", client: "Client Care Mastermind", prefix: "ccmconversion", slides: [1, 2, 3, 4, 5, 6] },
  { title: "How Often Does a Client Complete an Intake and Never Return?", client: "Client Care Mastermind", prefix: "ccmdropoff", slides: [1, 2, 3, 4, 5, 6] },
  { title: "One Small Listening Strategy", client: "Client Care Mastermind", prefix: "ccmlistening", slides: [1, 2, 3, 4, 5, 6] },
  { title: "About to Speak and Your Voice Shakes?", client: "Emotive Agility", prefix: "easpeak", slides: [1, 2, 3, 4, 5, 6] },
  { title: "Confidence Isn't about Faking It", client: "Emotive Agility", prefix: "eaconfidence", slides: [1, 2, 3, 4, 5, 6] },
  { title: "What Is Emotive Agility?", client: "Emotive Agility", prefix: "eawhatis", slides: [1, 2, 3, 4, 5] },
  { title: "3 Places Your Profit Is Leaking Right Now", client: "Symmetrical Solutions", prefix: "leak", slides: [1, 2, 3, 4, 5, 6] },
  { title: "You're Not Ready for a CFO", client: "Symmetrical Solutions", prefix: "cfo", slides: [1, 2, 3, 4, 5, 6] },
  { title: "5 Lies You Believe About Your Emotions", client: "Laura Slezinger", prefix: "lies", slides: [1, 2, 3, 4, 5, 6] },
  { title: "Anxiousness Isn't Failure, It's a Signal", client: "Non-Anxious Mom", prefix: "mamas", slides: [1, 2, 3, 4, 5] },
  { title: "3 Things Every Woman Should Do in Her 50s", client: "Midlife content", prefix: "things", slides: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { title: "Finding Peace through Faith in Midlife", client: "Midlife content", prefix: "peace", slides: [1, 2, 3, 4, 5, 6, 7, 8] },
  { title: "3 Things I Learned about Empty Nesting", client: "Midlife content", prefix: "nest", slides: [1, 2, 4, 5, 6, 7, 8] }
];

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Adds a row of buttons that show only the items in one group.
function addFilters(bar, items, key) {
  for (const name of ["All", ...new Set(items.map((item) => item[key]))]) {
    const button = el("button", { type: "button", textContent: name });
    button.setAttribute("aria-pressed", String(name === "All"));
    button.addEventListener("click", () => {
      for (const other of bar.children) other.setAttribute("aria-pressed", String(other === button));
      for (const item of items) {
        item.card.hidden = name !== "All" && item[key] !== name;
        item.refresh?.();
      }
    });
    bar.append(button);
  }
}

/* Videos */
const grid = document.getElementById("videos");
const player = document.getElementById("player");
const frame = document.getElementById("player-frame");

function play(video) {
  document.getElementById("player-title").textContent = video.title;
  frame.replaceChildren(el("iframe", {
    src: `https://drive.google.com/file/d/${video.id}/preview`,
    title: video.title,
    allow: "autoplay; fullscreen"
  }));
  player.showModal();
}
document.getElementById("player-close").addEventListener("click", () => player.close());
player.addEventListener("click", (event) => { if (event.target === player) player.close(); });
player.addEventListener("close", () => frame.replaceChildren()); // stops playback

for (const video of videos) {
  const poster = el("span", { className: "poster" });
  const words = () => el("span", { className: "words", textContent: video.title, ariaHidden: "true" });
  if (video.cover) {
    const img = el("img", { alt: "", loading: "lazy" });
    img.addEventListener("error", () => img.replaceWith(words()));
    img.src = `video-${video.cover}.jpg`;
    poster.append(img);
  } else {
    poster.append(words());
  }
  poster.append(el("span", { className: "play" }));
  const card = el("button", { type: "button", className: "video" }, poster,
    el("span", { className: "label", textContent: video.title }));
  card.setAttribute("aria-label", `Play video: ${video.title}`);
  card.addEventListener("click", () => play(video));
  video.card = card;
  grid.append(card);
}

for (const button of document.querySelectorAll("[data-video]")) {
  button.addEventListener("click", () => play(videos.find((video) => video.id === button.dataset.video)));
}

addFilters(document.getElementById("filters"), videos, "group");

/* Carousels */
for (const carousel of carousels) {
  const { title, client, prefix, slides } = carousel;
  const total = slides.length;
  const track = el("div", { className: "track", tabIndex: 0 }, ...slides.map((n, i) => el("img", {
    loading: "lazy", width: 960, height: 1200,
    alt: `${title}, slide ${i + 1} of ${total}`, src: `${prefix}-${n}.jpg`
  })));
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", title);
  const back = el("button", { type: "button", textContent: "Back", disabled: true });
  const next = el("button", { type: "button", textContent: "Next" });
  const count = el("span", { textContent: `1 of ${total}` });
  back.setAttribute("aria-label", `Previous slide: ${title}`);
  next.setAttribute("aria-label", `Next slide: ${title}`);
  const position = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (step) => track.scrollTo({ left: (position() + step) * track.clientWidth, behavior: "smooth" });
  back.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  carousel.refresh = () => {
    if (!track.clientWidth) return; // hidden by a filter
    const now = position();
    count.textContent = `${now + 1} of ${total}`;
    back.disabled = now === 0;
    next.disabled = now === total - 1;
  };
  track.addEventListener("scroll", carousel.refresh);
  carousel.card = el("div", { className: "carousel" }, track,
    el("h4", { textContent: title }), el("p", { className: "client", textContent: client }),
    el("div", { className: "controls" }, back, next, count));
  document.getElementById("carousels").append(carousel.card);
}
addFilters(document.getElementById("carousel-filters"), carousels, "client");

// Right-click would otherwise offer "Save video as".
document.querySelector("#words video").addEventListener("contextmenu", (event) => event.preventDefault());

/* Sections fade in once as they scroll into view. Anything already on screen stays put. */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("seen");
      watcher.unobserve(target);
      target.addEventListener("transitionend", () => target.classList.remove("reveal", "seen"), { once: true });
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const block of document.querySelectorAll("section:not(.hero) > .wrap > *")) {
    if (block.getBoundingClientRect().top < innerHeight) continue;
    block.classList.add("reveal");
    watcher.observe(block);
  }
}
