const WORKER_URL = "https://[YOUR-WORKER-NAME].[YOUR-ACCOUNT].workers.dev";
 
const userInput = document.getElementById("user-input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
 
btn.addEventListener("click", function () {
  const val = userInput.value;
 
  if (val.trim() === "") {
    result.innerHTML += "<p>Please type a question first.</p>";
    return;
  }
 
  result.innerHTML += "<p>Thinking...</p>";
 
  fetch(WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ question: val })
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        result.innerHTML += "<p>Error: " + data.error + "</p>";
      } else {
        result.innerHTML += "<p>" + data.answer + "</p>";
      }
    })
    .catch((error) => {
      result.innerHTML += "<p>Something went wrong: " + error.message + "</p>";
    });
});
 
