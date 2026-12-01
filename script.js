
const userInput = document.getElementById("user-input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

// Listen for the user clicking the Ask AI button
btn.addEventListener("click", async function () {
    const val = userInput.value.trim();

    if (val === "") {
        result.textContent = "Please enter a question first!";
        return;
    }

    result.textContent = "Thinking...";

    try {
        // Send the question to your backend
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: val
            })
        });

        if (!res.ok) {
            throw new Error("Something went wrong.");
        }

        const data = await res.json();

        // Display the AI response safely
        result.textContent = data.answer;

    } catch (error) {
        console.error(error);
        result.textContent =
            "Sorry! Something went wrong. Please try again.";
    }
});
