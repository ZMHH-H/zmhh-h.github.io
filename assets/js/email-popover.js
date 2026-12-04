(() => {
  const contact = document.querySelector(".email-contact");
  if (!contact) return;
  const trigger = contact.querySelector(".email-trigger");
  const popover = contact.querySelector(".email-popover");
  const address = popover.querySelector(".email-popover-address");
  const copy = popover.querySelector(".email-copy");
  const copyLabel = copy.querySelector(".email-copy-label");
  const status = popover.querySelector(".email-copy-status");
  const setOpen = (open) => {
    popover.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) {
      copyLabel.textContent = "Copy";
      status.textContent = "";
    }
  };

  trigger.addEventListener("click", () => {
    setOpen(popover.hidden);
  });
  document.addEventListener("pointerdown", (event) => {
    if (!contact.contains(event.target)) setOpen(false);
  });
  contact.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !contact.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !popover.hidden) {
      setOpen(false);
      trigger.focus();
    }
  });
  copy.addEventListener("click", async () => {
    copy.disabled = true;
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      copyLabel.textContent = "Copied";
      status.textContent = "Email address copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyLabel.textContent = "Copy manually";
      status.textContent = "Please copy the selected email address.";
    } finally {
      copy.disabled = false;
    }
  });
})();
