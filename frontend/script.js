let currentShortId = "";

async function shortenUrl() {
  const longUrl = document.getElementById("longUrl").value;

  if (!longUrl) {
    alert("Please enter a URL");
    return;
  }

  const response = await fetch("/url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ url: longUrl })
  });

  const data = await response.json();

  currentShortId = data.id;

  const shortUrl = `${window.location.origin}/${data.id}`;

  document.getElementById("shortUrl").innerText = shortUrl;
  document.getElementById("shortUrl").href = shortUrl;

  document.getElementById("result").classList.remove("hidden");
}

async function getAnalytics() {
  const response = await fetch(`/url/analytics/${currentShortId}`);
  const data = await response.json();

  document.getElementById("clicks").innerText = data.totalClicks;

  const list = document.getElementById("visitList");
  list.innerHTML = "";

  data.visitHistory.forEach(item => {
    const li = document.createElement("li");
    li.innerText = new Date(item.timestamp).toLocaleString();
    list.appendChild(li);
  });
}

async function getAllUrls() {
  const response = await fetch("/url/all");
  const data = await response.json();

  const container = document.getElementById("allUrls");
  container.innerHTML = "<h3>All Shortened URLs</h3>";

  data.forEach(item => {
    const div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.margin = "10px";
    div.style.padding = "10px";

    div.innerHTML = `
      <p><b>Short URL:</b> ${window.location.origin}/${item.shortId}</p>
      <p><b>Original URL:</b> ${item.redirectURL}</p>
      <p><b>Total Clicks:</b> ${item.totalClicks}</p>
      <p><b>Visit History:</b></p>
      <ul>
        ${item.visitHistory
          .map(v => `<li>${new Date(v.timestamp).toLocaleString()}</li>`)
          .join("")}
      </ul>
    `;

    container.appendChild(div);
  });
}

