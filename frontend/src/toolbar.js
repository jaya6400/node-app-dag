import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        padding: '12px',
        background: 'cyan',
        borderBottom: '1px solid #1e293b',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />

        {/* New nodes */}
        <DraggableNode type="logger" label="Logger" />
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="delay" label="Delay" />
        <DraggableNode type="condition" label="Condition" />
        <DraggableNode type="api" label="API" />
      </div>
    </div>
  );
};

