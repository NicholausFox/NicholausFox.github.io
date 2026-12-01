const userInput = document.getElementById("user-input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

// When a user clicks the button we send our request to the Gemini API
btn.addEventListener("click", function () {
  const val = userInput.value;

  // TODO: Get your own API key here: https://makersuite.google.com/app/apikey
  fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AQ.Ab8RN6KCdLE2T_CpjA7-b-BsEWZrMSg9tTmuZXxi5_r1y2DoxA",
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
