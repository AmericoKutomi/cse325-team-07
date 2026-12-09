// Small site-wide helpers. Loaded once from App.razor (no inline script, so it
// works with the Content-Security-Policy).
(() => {
    "use strict";

    // Move keyboard focus to an element by id. Used by interactive pages after
    // an action re-renders the list (Blazor calls goalTracker.focus).
    function focusById(id) {
        const el = document.getElementById(id);
        if (!el) {
            return;
        }
        if (!el.matches("a, button, input, select, textarea, [tabindex]")) {
            el.setAttribute("tabindex", "-1");
        }
        el.focus({ preventScroll: false });
    }

    window.goalTracker = { focus: focusById };
})();
