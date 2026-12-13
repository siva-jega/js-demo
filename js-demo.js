const rows = Array.from({ length: 7 }, (_, i) => ({ id: i + 1, title: "Title " + (i + 1) }));
const body = document.getElementById("canvas");

function move(index, delta) {
    const next = index + delta;
    if (next < 0 || next >= rows.length) return;
    [rows[index], rows[next]] = [rows[next], rows[index]];
    render();
    const buttons = body.rows[next].querySelectorAll("button");
    const preferred = buttons[delta < 0 ? 0 : 1];
    (preferred.disabled ? body.rows[next].querySelector("button:enabled") : preferred).focus();
    document.getElementById("status").textContent =
        rows[next].title + " moved to position " + (next + 1) + " of " + rows.length + ".";
}

function render() {
    body.replaceChildren();
    rows.forEach((item, index) => {
        const row = body.insertRow();
        row.insertCell().textContent = item.id;
        row.insertCell().textContent = item.title;
        const controls = row.insertCell();
        for (const [label, delta] of [["Up", -1], ["Down", 1]]) {
            const button = document.createElement("button");
            button.textContent = label;
            button.setAttribute("aria-label", "Move " + item.title + " " + label.toLowerCase());
            button.disabled = index + delta < 0 || index + delta >= rows.length;
            button.addEventListener("click", () => move(index, delta));
            controls.append(button);
        }
    });
}

render();
