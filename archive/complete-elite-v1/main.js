// Phone-only call bar: hidden on first load, visible once the hero is passed.
(() => {
  const bar = document.getElementById("call-bar");
  const hero = document.querySelector(".hero-card");
  if (!bar || !hero) return;

  let ticking = false;
  function update() {
    ticking = false;
    const show = window.scrollY > hero.offsetHeight - 120;
    bar.classList.toggle("is-visible", show);
    bar.toggleAttribute("inert", !show);
    bar.setAttribute("aria-hidden", String(!show));
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
})();

// Callback form: native validation, Web3Forms when a real key is present.
// With the placeholder key, the form tells the visitor to call instead of pretending to send.
(() => {
  const form = document.getElementById("callback-form");
  if (!form) return;

  const PLACEHOLDER_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button ? button.textContent : "";

  function showStatus(message, isLink = false) {
    if (!status) return;
    status.classList.remove("hidden");
    if (isLink) {
      status.innerHTML =
        'Call Jesse at <a class="inline-link" href="tel:+15195732997">(519) 573-2997</a> to book your callback.';
    } else {
      status.textContent = message;
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const keyField = form.elements.namedItem("access_key");
    const key = keyField && "value" in keyField ? String(keyField.value).trim() : "";

    if (!key || key === PLACEHOLDER_KEY) {
      showStatus("", true);
      return;
    }

    if (button) {
      button.disabled = true;
      button.textContent = "Sending…";
    }
    showStatus("Sending your request…");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        form.reset();
        showStatus("Thanks. Your request was sent to Jesse.");
      } else {
        showStatus("That did not send. Call Jesse at (519) 573-2997.");
      }
    } catch (error) {
      showStatus("That did not send. Call Jesse at (519) 573-2997.");
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = buttonLabel;
      }
    }
  });
})();
