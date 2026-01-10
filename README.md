# Node DAG Pipeline Builder

A simplified visual pipeline builder inspired by VectorShift. Users can construct pipelines using draggable nodes, connect them visually, and validate whether the resulting pipeline forms a Directed Acyclic Graph (DAG).

---

**Demo Video:** [Link](https://drive.google.com/file/d/10B6t7veyzNIH2cQbg4hP07KUXyw90mu7/view?usp=drive_link)

## Features

### Frontend
- **Drag-and-drop pipeline editor** built with React Flow
- **Reusable BaseNode abstraction** for consistent node layout
- **Multiple node types:**
  - Input
  - Output
  - LLM
  - Text (auto-resizing with variable-based handles)
  - Logger
  - Math
  - Delay
  - Condition
  - API
- **Dynamic handle generation** for Text nodes using `{{variable}}` syntax
- **Styled toolbar and nodes** for clarity
- **Submit button** to validate pipelines

### Backend
- Built with **FastAPI**
- Receives pipeline graph (nodes + edges)
- Validates whether the pipeline is a DAG
- **Returns:**
  - Number of nodes
  - Number of edges
  - Whether the graph is a DAG
- Uses **Kahn's algorithm** (topological sort) for validation

---

## DAG Validation Logic

The backend determines whether the pipeline is a DAG by:

1. Building an adjacency list from edges
2. Tracking in-degrees for each node
3. Performing topological sorting
4. Verifying that all nodes are visited

If some nodes cannot be visited, the graph contains a cycle and is **not a DAG**.

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React, React Flow, Zustand |
| **Backend** | FastAPI, Python |
| **Communication** | REST (JSON) |
| **Algorithm** | Topological Sort - O(V + E) |

---

## Running the Project

### Frontend
```bash
cd frontend
npm install
npm start
```

**Runs on:** [http://localhost:3000](http://localhost:3000)

### Backend
```bash
cd backend
pip install fastapi uvicorn
python -m uvicorn main:app --reload
```

**Runs on:** [http://localhost:8000](http://localhost:8000)

---

## API Endpoint

### `POST /pipelines/parse`

**Request Body:**
```json
{
  "nodes": [{ "id": "node_1" }],
  "edges": [{ "source": "node_1", "target": "node_2" }]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 3,
  "is_dag": false
}
```

---

## Screenshots

![Pipeline Builder Screenshot](/screenshots/dag.PNG)

---

## Notes

- ✅ Cyclic pipelines are detected and reported correctly
- ✅ CORS is enabled for local frontend-backend communication
- ✅ Auto-resizing textarea in Text nodes
- ✅ Dynamic variable-based input handles using `{{variableName}}` syntax

---

## Author

**Jaya Dubey**
