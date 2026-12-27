// Sends the waitlist form to Kit without leaving the page. It only says
// "you're on the list" when Kit's answer says so.
{
  const box = document.getElementById("wait");
  const form = box.querySelector("form");
  const email = form.elements.email_address;
  const button = form.querySelector("button");
  const wrong = document.getElementById("wrong");
  const step = box.querySelector(".step");
  const frame = step.querySelector("iframe");
  const done = box.querySelector(".done");
  let busy = false;
  let extra = null; // { finish, timer } while Kit's extra step is open

  form.noValidate = true; // our own messages, the same in every browser

  const fail = (message, field) => {
    wrong.textContent = message;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", "wrong");
      field.focus();
    }
  };

  const clear = () => {
    wrong.textContent = "";
    for (const field of form.querySelectorAll("[aria-invalid]")) {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
  };
  form.addEventListener("input", clear);

  const waiting = (on) => {
    busy = on;
    email.readOnly = on;
    button.setAttribute("aria-disabled", on);
    button.textContent = on ? "Joining…" : "Join the waitlist";
  };

  const closeStep = () => {
    if (!extra) return;
    clearTimeout(extra.timer);
    extra = null;
    step.hidden = true;
    frame.removeAttribute("src");
    frame.removeAttribute("style");
  };

  const succeed = (phone) => {
    closeStep();
    done.querySelector("span").textContent = phone;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  };

  // Kit sometimes wants one more thing (a check that you're a person, or
  // consent) on a page of its own, which reports back with messages.
  const openStep = (url, text, finish, patience) => {
    extra = { finish };
    // If Kit already said yes and its page never appears, don't hold them up.
    if (patience) extra.timer = setTimeout(finish, patience);
    step.querySelector("p").textContent = text;
    step.querySelector("a").href = url;
    frame.src = url;
    form.hidden = true;
    step.hidden = false;
    step.querySelector("h3").focus();
  };

  addEventListener("message", (event) => {
    if (!extra || event.source !== frame.contentWindow) return;
    const { name, height } = event.data || {};
    if (name === "ckjs:guard:size") {
      clearTimeout(extra.timer);
      if (height) frame.style.height = `${height}px`;
    }
    if (name === "ckjs:guard:confirmed") extra.finish();
  });

  step.querySelector("button").addEventListener("click", () => {
    closeStep();
    form.hidden = false;
    email.focus();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    clear();
    email.value = email.value.trim();
    const data = new FormData(form);
    const phone = data.get("fields[device]");
    if (!phone) return fail("Choose iPhone or Android.", form.querySelector("input[type=radio]"));
    if (!email.validity.valid || !/@.+\../.test(email.value)) return fail("Type your email address, like you@example.com.", email);

    waiting(true);
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 20000);
    const again = "That didn’t go through. Please try again.";
    try {
      // No other headers: that way the browser doesn't have to ask Kit first.
      const response = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: stop.signal });
      const answer = response.ok ? await response.json().catch(() => null) : null;
      const url = (u) => (typeof u === "string" && u.startsWith("https://") ? u : null);
      const finish = () => succeed(phone);
      if (answer?.status === "success") {
        const consent = answer.consent?.enabled && url(answer.consent.url);
        if (consent) openStep(consent, "Answer Kit’s question below to finish.", finish, 10000);
        else finish();
      } else if (answer?.status === "quarantined" && url(answer.url)) {
        openStep(url(answer.url), "You’re not on the list yet. Kit wants to check you’re a person: do that below.", finish);
      } else if (answer?.errors?.fields?.includes("email_address")) {
        fail("That email address wasn’t accepted. Check it and try again.", email);
      } else {
        fail(again);
      }
    } catch {
      fail("We couldn’t reach the list. Check your connection and try again.");
    } finally {
      clearTimeout(timer);
      waiting(false);
    }
  });
}
