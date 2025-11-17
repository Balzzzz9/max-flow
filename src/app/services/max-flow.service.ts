import { Edge, Graph, PathStep, AlgorithmResult } from '../models/graph.model';

export class MaxFlowSolver {
  private residualGraph: number[][];
  private parent: number[];
  private steps: PathStep[] = [];

  constructor(private graph: Graph) {
    this.residualGraph = [];
    this.parent = [];
  }

  /**
   * Ford-Fulkerson Algorithm using DFS
   */
  fordFulkerson(source: number, sink: number): AlgorithmResult {
    this.steps = [];
    this.initializeResidualGraph();
    
    let maxFlow = 0;
    
    // While there exists an augmenting path from source to sink
    while (this.dfs(source, sink)) {
      // Find minimum residual capacity along the path
      let pathFlow = Number.MAX_VALUE;
      const path: number[] = [];
      
      for (let v = sink; v !== source; v = this.parent[v]) {
        const u = this.parent[v];
        pathFlow = Math.min(pathFlow, this.residualGraph[u][v]);
        path.unshift(v);
      }
      path.unshift(source);
      
      const augmentedEdges: Edge[] = [];
      for (let v = sink; v !== source; v = this.parent[v]) {
        const u = this.parent[v];
        this.residualGraph[u][v] -= pathFlow;
        this.residualGraph[v][u] += pathFlow;
        
        const originalEdge = this.findEdge(u, v);
        if (originalEdge) {
          augmentedEdges.push({
            from: u,
            to: v,
            capacity: originalEdge.capacity,
            flow: originalEdge.flow + pathFlow
          });
        }
      }
      
      this.steps.push({
        path,
        bottleneck: pathFlow,
        edges: augmentedEdges
      });
      
      maxFlow += pathFlow;
    }
    
    return {
      maxFlow,
      steps: this.steps,
      finalGraph: this.buildFinalGraph()
    };
  }

  /**
   * Edmonds-Karp Algorithm using BFS
   */
  edmondsKarp(source: number, sink: number): AlgorithmResult {
    this.steps = [];
    this.initializeResidualGraph();
    
    let maxFlow = 0;
    
    // While there exists an augmenting path from source to sink (using BFS)
    while (this.bfs(source, sink)) {
      // Find minimum residual capacity along the path
      let pathFlow = Number.MAX_VALUE;
      const path: number[] = [];
      
      for (let v = sink; v !== source; v = this.parent[v]) {
        const u = this.parent[v];
        pathFlow = Math.min(pathFlow, this.residualGraph[u][v]);
        path.unshift(v);
      }
      path.unshift(source);
      
      const augmentedEdges: Edge[] = [];
      for (let v = sink; v !== source; v = this.parent[v]) {
        const u = this.parent[v];
        this.residualGraph[u][v] -= pathFlow;
        this.residualGraph[v][u] += pathFlow;
        
        const originalEdge = this.findEdge(u, v);
        if (originalEdge) {
          augmentedEdges.push({
            from: u,
            to: v,
            capacity: originalEdge.capacity,
            flow: originalEdge.flow + pathFlow
          });
        }
      }
      
      this.steps.push({
        path,
        bottleneck: pathFlow,
        edges: augmentedEdges
      });
      
      maxFlow += pathFlow;
    }
    
    return {
      maxFlow,
      steps: this.steps,
      finalGraph: this.buildFinalGraph()
    };
  }

  /**
   * Depth-First Search to find augmenting path
   */
  private dfs(source: number, sink: number): boolean {
    const visited = new Array(this.residualGraph.length).fill(false);
    this.parent = new Array(this.residualGraph.length).fill(-1);
    
    const stack: number[] = [source];
    visited[source] = true;
    
    while (stack.length > 0) {
      const u = stack.pop()!;
      
      if (u === sink) {
        return true;
      }
      
      for (let v = 0; v < this.residualGraph.length; v++) {
        if (!visited[v] && this.residualGraph[u][v] > 0) {
          visited[v] = true;
          this.parent[v] = u;
          stack.push(v);
        }
      }
    }
    
    return false;
  }

  /**
   * Breadth-First Search to find shortest augmenting path
   */
  private bfs(source: number, sink: number): boolean {
    const visited = new Array(this.residualGraph.length).fill(false);
    this.parent = new Array(this.residualGraph.length).fill(-1);
    
    const queue: number[] = [source];
    visited[source] = true;
    
    while (queue.length > 0) {
      const u = queue.shift()!;
      
      for (let v = 0; v < this.residualGraph.length; v++) {
        if (!visited[v] && this.residualGraph[u][v] > 0) {
          visited[v] = true;
          this.parent[v] = u;
          queue.push(v);
          
          if (v === sink) {
            return true;
          }
        }
      }
    }
    
    return false;
  }

  /**
   * Initialize residual graph from original graph
   */
  private initializeResidualGraph(): void {
    const n = this.graph.nodes.length;
    this.residualGraph = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (const edge of this.graph.edges) {
      this.residualGraph[edge.from][edge.to] = edge.capacity;
    }
  }

  /**
   * Find edge in original graph
   */
  private findEdge(from: number, to: number): Edge | undefined {
    return this.graph.edges.find(e => e.from === from && e.to === to);
  }

  /**
   * Build final graph with flow values
   */
  private buildFinalGraph(): Graph {
    const finalEdges: Edge[] = this.graph.edges.map(edge => {
      const initialCapacity = this.residualGraph[edge.from][edge.to];
      const flow = edge.capacity - initialCapacity;
      
      return {
        ...edge,
        flow: Math.max(0, flow)
      };
    });
    
    return {
      nodes: [...this.graph.nodes],
      edges: finalEdges
    };
  }
}
