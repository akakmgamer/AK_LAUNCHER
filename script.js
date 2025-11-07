const feed = document.getElementById("feed");
let currentVideo = null;

// Fetch sample video clips from a free API (Pexels)
async function fetchReels() {
  try {
    const response = await fetch("https://api.pexels.com/videos/popular?per_page=5", {
      headers: { Authorization: "krJitFvkAZGd7vuhD3XETtSVAu90RxBPHzjOrrSRDxzsWYSsIT10nkWL" }  // replace with your own free API key
    });
    const data = await response.json();
    const videos = data.videos.map((v, i) => ({
      id: v.id,
      src: v.video_files[0].link,
      username: `@creator_${i + 1}`,
      caption: v.url.split("/").slice(-2, -1)[0].replace(/-/g, " "),
      likes: Math.floor(Math.random() * 500)
    }));
    renderReels(videos);
  } catch (err) {
    console.error("Error fetching reels:", err);
    // fallback local data
    renderReels([
      {
        id: 1,
        src: "https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4",
        username: "@ak_creator",
        caption: "Offline demo reel",
        likes: 100
      }
    ]);
  }
}

function renderReels(reels) {
  feed.innerHTML = "";
  reels.forEach((r) => {
    const reelDiv = document.createElement("div");
    reelDiv.className = "reel";
    reelDiv.innerHTML = `
      <video src="${r.src}" loop muted></video>
      <div class="info">
        <div class="username">${r.username}</div>
        <div class="caption">${r.caption}</div>
      </div>
      <div class="actions">
        <div class="action-btn like" data-id="${r.id}">❤️</div>
        <div class="likes" id="likes-${r.id}">${r.likes}</div>
        <div class="action-btn">💬</div>
        <div class="action-btn">📤</div>
      </div>
    `;
    feed.appendChild(reelDiv);
  });

  enablePlayback();
  enableLikes();
}

function enablePlayback() {
  const videos = document.querySelectorAll("video");
  window.addEventListener("scroll", () => {
    let found = false;
    videos.forEach((vid) => {
      const rect = vid.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight && !found) {
        if (currentVideo && currentVideo !== vid) currentVideo.pause();
        vid.play();
        currentVideo = vid;
        found = true;
      } else {
        vid.pause();
      }
    });
  });
}

function enableLikes() {
  document.querySelectorAll(".like").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const likeEl = document.getElementById(`likes-${id}`);
      let likes = parseInt(likeEl.textContent);
      btn.classList.toggle("liked");
      if (btn.classList.contains("liked")) {
        btn.style.color = "red";
        likes++;
      } else {
        btn.style.color = "white";
        likes--;
      }
      likeEl.textContent = likes;
    });
  });
}

window.addEventListener("load", fetchReels);

