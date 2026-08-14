"use strict";

const saveBtn = document.getElementById("save");
const loadBtn = document.getElementById("load");
const fileInput = document.getElementById("file-input");
const editor = document.getElementById("editor");

function save() {
    const blob = new Blob([editor.textContent], { type: "txt" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = "document";
    
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function load(file) {
    if (!file) {
        console.error("Loading file failed");
        return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
        editor.textContent = event.target.result;
    };

    reader.readAsText(file);
}

async function main() {
    const response = await fetch("assets/example.txt");
    
    if (response.ok) {
        const text = await response.text();
        editor.textContent = text;
    }
}

saveBtn.addEventListener("click", () => {
    save();
});

loadBtn.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", (event) => {
    load(event.target.files[0]);
})

main();
