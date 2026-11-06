for (const link of document.querySelectorAll("a[data-link][href]")) {
  const channel = link.dataset.link;
  const url = new URL(link.href);

  function reportClick() {
    // Connect an approved analytics provider to this event at launch.
    // Keep query strings and email addresses out of the event payload.
    window.dispatchEvent(new CustomEvent("siphu:outbound-click", {
      detail: { channel, hostname: url.hostname },
    }));
  }
  link.addEventListener("click", reportClick);
  link.addEventListener("auxclick", (event) => {
    if (event.button === 1) reportClick();
  });
}
