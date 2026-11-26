const AUTH_ME_URL = "/auth/me";
const UNAUTHENTICATED_MESSAGE = "Por favor inicia tu sesión.";

function nameFromEmail(email) {
    if (typeof email !== "string") {
        return "";
    }

    const localPart = email.split("@")[0];

    return localPart
        .split(".")
        .filter((part) => part.length > 0)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join(" ");
}

async function loadGreeting(greeting) {
    try {
        const response = await fetch(AUTH_ME_URL, {
            credentials: "same-origin",
            headers: { Accept: "application/json" },
        });

        if (!response.ok) {
            greeting.textContent = UNAUTHENTICATED_MESSAGE;
            return;
        }

        const data = await response.json();
        const name = nameFromEmail(data.email);

        greeting.textContent = name ? `¡Hola ${name}!` : UNAUTHENTICATED_MESSAGE;
    } catch {
        greeting.textContent = UNAUTHENTICATED_MESSAGE;
    }
}

if (typeof document !== "undefined") {
    const greeting = document.getElementById("greeting");

    if (greeting) {
        loadGreeting(greeting);
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { nameFromEmail };
}
