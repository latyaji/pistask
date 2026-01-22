import { useState } from "react";

export default function ReadMore({ text, limit = 50 }) {
  const [expanded, setExpanded] = useState(false);

  if (!text) return null;

  const words = text.split(" ");
  const isLong = words.length > limit;

  const displayText = expanded ? text : words.slice(0, limit).join(" ");

  return (
    <span>
      {displayText}
      {isLong && (
        <>
          {!expanded && "... "}
          <span
            onClick={() => setExpanded(!expanded)}
            style={{
              color: "#007bff",
              cursor: "pointer",
              marginLeft: "5px",
              fontWeight: "500",
            }}
          >
            {expanded ? "Read Less" : "Read More"}
          </span>
        </>
      )}
    </span>
  );
}
