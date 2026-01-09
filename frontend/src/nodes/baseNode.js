import { Handle, Position } from "reactflow";
import "./styles/style.css";

export default function BaseNode({
  title,
  inputs = [],
  outputs = [],
  children,
}) {
  console.log(`BaseNode "${title}" received ${inputs.length} inputs:`, inputs);
  
  return (
    <div className="node">
      <div className="node-header">{title}</div>

      {inputs.map((input, index) => {
        console.log(`Rendering handle for input:`, input);
        return (
          <Handle
            key={input.id}
            id={input.id}
            type="target"
            position={Position.Left}
            style={{ top: 40 + index * 24 }}
          />
        );
      })}

      <div className="node-body">{children}</div>

      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          id={output.id}
          type="source"
          position={Position.Right}
          style={{ top: 40 + index * 24 }}
        />
      ))}
    </div>
  );
}