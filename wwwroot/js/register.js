document.addEventListener("DOMContentLoaded", () => {
    const usernameInput = document.getElementById("register-username");
    const status = document.getElementById("username-status");

    if (!usernameInput || !status) {
        return;
    }

    let debounceTimer;
    let activeRequest;

    usernameInput.addEventListener("input", () => {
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

        status.textContent = "Checking username...";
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
                status.classList.add(result.available ? "text-success" : "text-danger");
                usernameInput.setAttribute("aria-invalid", String(!result.available));
            } catch (error) {
                if (error.name !== "AbortError") {
                    status.textContent = "Could not check username right now.";
                    status.classList.add("text-warning");
                }
            }
        }, 300);
    });
});
