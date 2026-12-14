import { useMemo, useState } from "react";
import Paper from "@mui/material/Paper";
import { DEFAULT_MARKDOWN, renderMarkdown } from "../data/markdown";

export default function MdPreviewer() {
  const [input, setInput] = useState(DEFAULT_MARKDOWN);
  const renderedHtml = useMemo(() => renderMarkdown(input), [input]);

  return (
    <div className="md-previewer">
      <textarea
        name="text"
        id="editor"
        aria-label="Markdown editor"
        cols="30"
        rows="10"
        onChange={(e) => {
          setInput(e.target.value);
        }}
        value={input}
      />

      <Paper
        id="preview"
        variant="outlined"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    </div>
  );
}
