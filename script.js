function togglePassword() {
    const pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

document.getElementById("password").addEventListener("input", function () {
    const pw = this.value;
    const scoreElem = document.getElementById("score");
    const suggestionsElem = document.getElementById("suggestions");
    const bar = document.getElementById("strength-bar");

    let score = 0;
    let suggestions = [];

    if (pw.length >= 12) score += 2;
    else if (pw.length >= 8) score += 1;
    else suggestions.push("Use at least 8 characters (12+ recommended)");

    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasDigit = /[0-9]/.test(pw);
    const hasSymbol = /[^A-Za-z0-9]/.test(pw);

    const varietyCount = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    if (varietyCount >= 3) score += 2;
    else if (varietyCount === 2) score += 1;
    else suggestions.push("Mix uppercase, lowercase, numbers, and symbols");

    if (!/(0123|1234|abcd|qwerty|password|1111)/i.test(pw)) score += 1;
    else suggestions.push("Avoid predictable sequences like 1234 or qwerty");

    if (/^(?:pranav|teju|admin|user)$/i.test(pw))
        suggestions.push("Avoid using names or common profile words");

    score = Math.max(0, Math.min(5, score));

    bar.style.width = (score / 5) * 100 + "%";
    bar.style.background =
        score <= 2 ? "red" : score === 3 ? "orange" : score === 4 ? "limegreen" : "green";

    scoreElem.textContent = `Score: ${score} / 5`;
    suggestionsElem.innerHTML = suggestions.map(s => `<li>${s}</li>`).join("");
});

document.getElementById("reportForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const payload = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        type: document.getElementById("type").value,
        desc: document.getElementById("desc").value,
        file: document.getElementById("file").files[0]?.name || null,
        timestamp: new Date().toISOString()
    };
    document.getElementById("preview").textContent = JSON.stringify(payload, null, 2);
});
