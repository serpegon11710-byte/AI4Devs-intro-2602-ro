document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("inputText");
    const output = document.getElementById("outputText");

    input.addEventListener("input", () => {
        const original = input.value;
        const reversed = original.split("").reverse().join("");
        output.value = reversed;
    });
});