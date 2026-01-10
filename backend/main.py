from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
from collections import defaultdict, deque

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


class PipelineRequest(BaseModel):
    nodes: List[Dict]
    edges: List[Dict]


@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelineRequest):
    nodes = payload.nodes
    edges = payload.edges

    num_nodes = len(nodes)
    num_edges = len(edges)

    graph = defaultdict(list)
    in_degree = defaultdict(int)

    #Kahn's Algorithm - checks whether a graph is acyclic or not
    for edge in edges:
        source = edge["source"]
        target = edge["target"]
        graph[source].append(target)
        in_degree[target] += 1

    queue = deque()
    for node in nodes:
        node_id = node["id"]
        if in_degree[node_id] == 0:
            queue.append(node_id)

    visited = 0
    while queue:
        current = queue.popleft()
        visited += 1
        for neighbor in graph[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = visited == num_nodes

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }
