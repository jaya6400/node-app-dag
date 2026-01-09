import BaseNode from "./baseNode";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      inputs={[
        { id: `${id}-request` },
      ]}
      outputs={[
        { id: `${id}-response` },
      ]}
    >
      <div>External API call</div>
    </BaseNode>
  );
};
