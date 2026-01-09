import BaseNode from "./baseNode";

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      inputs={[
        { id: `${id}-condition` },
      ]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` },
      ]}
    >
      <div>True / False branching</div>
    </BaseNode>
  );
};
