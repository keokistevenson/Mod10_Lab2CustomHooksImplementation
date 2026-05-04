import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

function DebounceSearchDemo() {
  const [searchText, setSearchText] = useState("");
  const [delay, setDelay] = useState(600);

  const debouncedValue = useDebounce(searchText, delay);

  const searchResults =
    debouncedValue.trim() === ""
      ? []
      : [
          `Result for "${debouncedValue}": Item 1`,
          `Result for "${debouncedValue}": Item 2`,
          `Result for "${debouncedValue}": Item 3`,
        ];

  return (
    <div>
      <h2>Debounce Search Demo</h2>

      <label>
        Debounce Delay (ms):{" "}
        <input
          type="number"
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
        />
      </label>

      <br />
      <br />

      <input
        type="text"
        value={searchText}
        placeholder="Type to search..."
        onChange={(e) => setSearchText(e.target.value)}
      />

      <p>
        <strong>Current Input:</strong> {searchText}
      </p>

      <p>
        <strong>
          <em>Debounced Value (after {delay}ms):</em>
        </strong>{" "}
        {debouncedValue}
      </p>

      <p>Simulated Search Results:</p>

      {searchResults.length === 0 ? (
        <p>Type to see results.</p>
      ) : (
        <ul>
          {searchResults.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DebounceSearchDemo;