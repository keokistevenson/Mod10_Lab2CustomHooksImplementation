import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

function DebounceDemo() {
  const [text, setText] = useState("");

  const debouncedText = useDebounce(text, 500);

  return (
    <div>
      <h2>Debounce Demo</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />

      <p>Current Value: {text}</p>
      <p>Debounced Value: {debouncedText}</p>
    </div>
  );
}

export default DebounceDemo;