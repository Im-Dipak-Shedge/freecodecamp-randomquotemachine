import { useState } from "react";
import "./App.css";

const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    text: "Success is not final, failure is not fatal.",
    author: "Winston Churchill",
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
  },
];

function App() {
  const randomQuote = () => quotes[Math.floor(Math.random() * quotes.length)];

  const [quote, setQuote] = useState(randomQuote());

  const handleNewQuote = () => {
    let newQuote = randomQuote();

    while (newQuote.text === quote.text) {
      newQuote = randomQuote();
    }

    setQuote(newQuote);
  };

  const tweetUrl = `https://twitter.com/intent/tweet?text="${quote.text}" - ${quote.author}`;

  return (
    <div className="container">
      <div id="quote-box">
        <p id="text">"{quote.text}"</p>

        <p id="author">- {quote.author}</p>

        <div className="buttons">
          <a
            id="tweet-quote"
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tweet
          </a>

          <button id="new-quote" onClick={handleNewQuote}>
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
