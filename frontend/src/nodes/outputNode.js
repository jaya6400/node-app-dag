import { useState, useEffect, useRef } from "react";
import BaseNode from "./baseNode";

export const OutputNode = ({ id, data }) => {
  const [message, setMessage] = useState(
    data?.message || "Output message"
  );
  const textareaRef = useRef(null);

  // Auto resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [message]);

  return (
    <BaseNode
      title="Output"
      inputs={[
        { id: `${id}-input` },
      ]}
    >
      <label>
        Message:
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            width: "100%",
            resize: "none",
            overflow: "hidden",
          }}
        />
      </label>
    </BaseNode>
  );
};