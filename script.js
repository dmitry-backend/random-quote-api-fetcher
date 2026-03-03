const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("quoteBtn");
const errorMsg = document.getElementById("errorMsg");

const fetchQuote = async () => {
  btn.disabled = true;

  errorMsg.textContent = "";
  quoteEl.textContent = "Loading...";
  authorEl.textContent = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    quoteEl.textContent = `"${data.quote}"`;
    authorEl.textContent = `- ${data.author}`;

  } catch (error) {
    console.error(error); // Optional: see actual error in console
    quoteEl.textContent = "";
    authorEl.textContent = "";
    errorMsg.textContent = "Failed to load quote. Please try again.";
  }

  btn.disabled = false;
};

btn.addEventListener("click", fetchQuote);
