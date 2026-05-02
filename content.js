let currentTitle = null;

function getNetflixTitle() {
    const titleElement = document.querySelector("strong");
    if (!titleElement) return null;
    return titleElement.textContent.trim();
}

async function fetchRating(title) {
    try {
        const response = await fetch(`http://127.0.0.1:5000/film?title=${encodeURIComponent(title)}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching rating:", error);
        return null;
    }
}

function injectRatingWidget(data) {
    const existing = document.getElementById("tmdb-rating-widget");
    if (existing) existing.remove();

    const container = document.querySelector(".buttonControls--container");
    if (!container) return;

    const widget = document.createElement("div");
    widget.id = "tmdb-rating-widget";
    widget.innerHTML = `
    <span style="color: rgb(1, 180, 228); font-size: 11px; font-weight: 900; letter-spacing: 0.5px;">TMDB</span>
    <span style="color: #f5c518;">★</span>
    <span>${data.rating.toFixed(1)}</span>
    <span style="opacity:0.7; font-size:12px;">(${data.vote_count.toLocaleString()})</span>
`   ;
   widget.style.cssText = `
    display: flex;
    align-items: center;
    gap: 6px;
    color: white;
    font-family: sans-serif;
    font-size: 14px;
    font-weight: bold;
    margin-left: 12px;
    background: rgba(1, 180, 228, 0.15);
    border: 1px solid rgba(1, 180, 228, 0.5);
    padding: 4px 10px;
    border-radius: 6px;
`   ;

    container.appendChild(widget);
}

async function handlePageChange() {
    const title = getNetflixTitle();
    if (!title || title === currentTitle) return;
    
    currentTitle = title;
    const data = await fetchRating(title);
    if (data && !data.error) {
        injectRatingWidget(data);
    }
}

const observer = new MutationObserver(() => {
    setTimeout(handlePageChange, 1000);
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

setTimeout(handlePageChange, 2000);