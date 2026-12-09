// Small site-wide helpers. Loaded once from App.razor as an external file
// (no inline script), so it works with the Content-Security-Policy.
// Event delegation on document keeps working after Blazor's enhanced
// navigation replaces parts of the page.
(() => {
    "use strict";

    // Move keyboard focus to an element by id. Interactive pages call this
    // through JS interop (goalTracker.focus) after an action re-renders.
    function focusById(id) {
        const el = document.getElementById(id);
        if (!el) {
            return;
        }
        if (!el.matches("a[href], button, input, select, textarea, [tabindex]")) {
            el.setAttribute("tabindex", "-1");
        }
        el.focus();
    }

    function setMenu(toggle, open) {
        const menu = document.getElementById(toggle.getAttribute("aria-controls"));
        toggle.setAttribute("aria-expanded", String(open));
        if (menu) {
            menu.classList.toggle("is-open", open);
        }
    }

    document.addEventListener("click", (event) => {
        // Mobile navigation toggle.
        const toggle = event.target.closest(".navbar-toggler[aria-controls]");
        if (toggle) {
            setMenu(toggle, toggle.getAttribute("aria-expanded") !== "true");
            return;
        }

        // Skip link: move focus (not just scroll) to the main landmark.
        const skip = event.target.closest("a.skip-link");
        if (skip) {
            const target = document.getElementById("main");
            if (target) {
                event.preventDefault();
                target.focus();
                target.scrollIntoView();
            }
        }
    });

    // Escape closes the open mobile menu and returns focus to its button.
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") {
            return;
        }
        const toggle = document.querySelector(".navbar-toggler[aria-expanded='true']");
        if (toggle) {
            setMenu(toggle, false);
            toggle.focus();
        }
    });

    // Live "is this username available?" check on the Sign up page
    // (originally wwwroot/js/register.js). Delegated, so it still works when
    // the page is reached through Blazor's enhanced navigation, where scripts
    // inside page content are not run.
    let debounceTimer;
    let activeRequest;

    document.addEventListener("input", (event) => {
        const usernameInput = event.target;
        if (!(usernameInput instanceof HTMLInputElement) || usernameInput.id !== "register-username") {
            return;
        }

        const status = document.getElementById("username-status");
        if (!status) {
            return;
        }

        window.clearTimeout(debounceTimer);
        if (activeRequest) {
            activeRequest.abort();
        }

        const username = usernameInput.value.trim();
        status.textContent = "";
        status.className = "form-text";
        usernameInput.removeAttribute("aria-invalid");

        if (username.length < 3) {
            return;
        }

        status.textContent = "Checking username…";
        debounceTimer = window.setTimeout(async () => {
            activeRequest = new AbortController();

            try {
                const response = await fetch(
                    `/account/check-username?username=${encodeURIComponent(username)}`,
                    { signal: activeRequest.signal });

                if (!response.ok) {
                    throw new Error(`Username check failed with status ${response.status}.`);
                }

                const result = await response.json();
                if (usernameInput.value.trim() !== username) {
                    return;
                }

                status.textContent = result.available
                    ? "Username is available."
                    : "That username is already taken.";
                status.classList.add(result.available ? "status-ok" : "status-error");
                usernameInput.setAttribute("aria-invalid", String(!result.available));
            } catch (error) {
                if (error.name !== "AbortError") {
                    status.textContent = "Could not check username right now.";
                    status.classList.add("status-warning");
                }
            }
        }, 300);
    });

    window.goalTracker = { focus: focusById };
})();
