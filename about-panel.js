const closeMessage = "close-about-panel";
const isArchivePage = document.currentScript.hasAttribute("data-archive-page");
const isEmbedded =
  window.parent !== window &&
  (isArchivePage || new URLSearchParams(window.location.search).has("embedded"));

if (isEmbedded) {
  document.documentElement.classList.add(
    isArchivePage ? "embedded-archive" : "embedded-about",
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      window.parent.postMessage(closeMessage, "*");
    }
  });
}

const aboutPanel = document.getElementById("about-panel");

if (aboutPanel && typeof aboutPanel.showModal === "function") {
  const panelTitle = aboutPanel.querySelector("h2");
  const panelFrame = aboutPanel.querySelector("iframe");
  const panelLinks = document.querySelectorAll(
    "#about .inline-links a, #archive [data-panel-title]",
  );

  for (const link of panelLinks) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      const url = new URL(link.href);
      url.searchParams.set("embedded", "");
      aboutPanel.classList.toggle(
        "about-panel-large",
        link.hasAttribute("data-panel-large"),
      );
      panelTitle.textContent = link.dataset.panelTitle ?? link.textContent.trim();
      panelFrame.title = panelTitle.textContent;
      panelFrame.src = url.href;
      aboutPanel.showModal();
    });
  }

  aboutPanel.addEventListener("close", () => {
    if (!aboutPanel.open) {
      panelFrame.removeAttribute("src");
    }
  });
  aboutPanel.addEventListener("click", (event) => {
    if (event.target === aboutPanel) {
      aboutPanel.close();
    }
  });

  window.addEventListener("message", (event) => {
    if (
      aboutPanel.open &&
      event.source === panelFrame.contentWindow &&
      event.data === closeMessage
    ) {
      aboutPanel.close();
    }
  });
}
