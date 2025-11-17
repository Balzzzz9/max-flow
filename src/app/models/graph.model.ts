export interface Edge {
  from: number;
  to: number;
  capacity: number;
  flow: number;
}

export interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

export interface Graph {
  nodes: Node[];
  edges: Edge[];
}

export interface PathStep {
  path: number[];
  bottleneck: number;
  edges: Edge[];
}

export interface AlgorithmResult {
  maxFlow: number;
  steps: PathStep[];
  finalGraph: Graph;
}
