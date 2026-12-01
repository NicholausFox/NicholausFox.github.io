const userInput = document.getElementById("user-input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

// When a user clicks the button we send our request to the Gemini API
btn.addEventListener("click", function () {
  const val = userInput.value;

  // TODO: Get your own API key here: https://makersuite.google.com/app/apikey
  fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AQ.Ab8RN6L5GgassTT7w15zF04Y75hVJgNTlOGA3DURZT_F7n0q9A",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{
              text: `
Respond to the user query: ${val}

Do NOT use markdown format! Only respond in plain text with NO formatting.
` }]
          }
        ]
      })
    }
  )
    .then((res) => res.json())
    .then((data) => {
      const response = data.candidates[0].content.parts[0].text;
      console.log(response);
      // Add this to our results div
      result.innerHTML += `<p>${response}</p>`;
    });
});
