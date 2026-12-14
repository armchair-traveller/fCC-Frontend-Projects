import { useState } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import TwitterIcon from "@mui/icons-material/Twitter";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { shuffleQuotes } from "../data/quotes";

export default function QuoteBox() {
  const [quotes, setQuotes] = useState(() => shuffleQuotes());
  const { text: quote, author } = quotes[0];

  const handleNewQuote = () => {
    setQuotes((prev) =>
      prev.length > 1 ? prev.slice(1) : shuffleQuotes(prev[0].text),
    );
  };

  const tweetHref = `https://twitter.com/intent/tweet?hashtags=quotes&text=${encodeURIComponent(
    `"${quote}" ${author}`,
  )}`;

  return (
    <Card
      id="quote-box"
      variant="outlined"
      sx={{
        maxWidth: "85vw",
        width: 700,
        margin: "0 auto",
        padding: "10px",
      }}
    >
      <FormatQuoteIcon />
      <h1 id="text">{quote}</h1>
      <p id="author">{author}</p>
      <div className="quote-buttons">
        <Button
          component="a"
          id="tweet-quote"
          href={tweetHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tweet this quote"
        >
          <TwitterIcon />
        </Button>
        <Button id="new-quote" type="button" onClick={handleNewQuote}>
          New Quote&ensp;
          <ChatBubbleOutlineOutlinedIcon />
        </Button>
      </div>
    </Card>
  );
}
