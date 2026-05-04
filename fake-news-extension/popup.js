document.getElementById("checkBtn").addEventListener("click", async () => {
  const btn = document.getElementById("checkBtn");
  const statusText = document.getElementById("statusText");
  const resultBox = document.getElementById("resultBox");

  // Loading state
  btn.classList.add("loading");
  btn.querySelector(".btn-text").textContent = "SCANNING...";
  statusText.textContent = "Analyzing page content...";
  resultBox.classList.add("hidden");

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const injected = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body.innerText.substring(0, 2000)
    });

    const text = injected[0].result.toLowerCase();

    const fakeKeywords = [
      "breaking", "shocking", "click here", "you won't believe",
      "exclusive", "urgent", "viral", "must watch", "fake"
    ];

    let score = 0;
    let reasons = [];

    for (const word of fakeKeywords) {
      if (text.includes(word)) {
        score += 1;
        reasons.push("Contains '" + word + "'");
      }
    }

    const trustScore = Math.max(0, 100 - score * 15);
    const risk = score >= 3 ? "HIGH" : score === 2 ? "MEDIUM" : "LOW";
    const prediction = score >= 2 ? "Suspicious \u274C" : "Likely Real \u2705";

    if (reasons.length === 0) {
      reasons = ["No suspicious keywords found"];
    }

    document.getElementById("verdict").textContent = prediction;

    const badge = document.getElementById("riskBadge");
    badge.textContent = risk;
    badge.className = "risk-badge " + risk;

    const bar = document.getElementById("trustBar");
    const scoreNum = document.getElementById("scoreNum");
    bar.className = "trust-bar " + risk;
    scoreNum.textContent = trustScore + "%";
    setTimeout(() => { bar.style.width = trustScore + "%"; }, 50);

    const list = document.getElementById("reasonsList");
    list.innerHTML = "";
    const isClean = reasons[0].includes("No suspicious");
    reasons.forEach(r => {
      const li = document.createElement("li");
      li.textContent = r;
      if (isClean) li.classList.add("clean");
      list.appendChild(li);
    });

    resultBox.classList.remove("hidden");
    statusText.textContent = "Scan complete";

  } catch (e) {
    statusText.textContent = "Error: " + e.message;
  }

  btn.classList.remove("loading");
  btn.querySelector(".btn-text").textContent = "SCAN ARTICLE";
});
