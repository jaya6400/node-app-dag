import { useState, useEffect, useRef, useMemo } from "react";
import BaseNode from "./baseNode";

const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const vars = new Set();
  let match;

  while ((match = regex.exec(text)) !== null) {
    vars.add(match[1]);
  }

  return Array.from(vars);
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  // Extract variables from text
  const variables = useMemo(
    () => extractVariables(currText),
    [currText]
  );

  // Create input handles for each variable
  const inputHandles = variables.map((v) => ({
    id: `${id}-${v}`,
  }));

  return (
    <BaseNode
      title="Text"
      inputs={inputHandles}
      outputs={[
        { id: `${id}-output` },
      ]}
    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{
            width: "100%",
            resize: "none",
            overflow: "hidden",
            minHeight: "40px",
          }}
        />
      </label>
    </BaseNode>
  );
};