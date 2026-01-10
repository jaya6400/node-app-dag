import { useEffect, useState } from "react";
import BaseNode from "./baseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [inputs, setInputs] = useState([]);

  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];

    const uniqueVars = [...new Set(matches.map(m => m[1]))];

    setInputs(
      uniqueVars.map(v => ({
        id: `${id}-${v}`
      }))
    );
  }, [text, id]);

  return (
    <BaseNode
      title="Text"
      inputs={inputs}
      outputs={[{ id: `${id}-output` }]}
    >
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        style={{
          width: "100%",
          minHeight: "40px",
          resize: "none"
        }}
      />
    </BaseNode>
  );
};
