import { Graph } from '../models/graph.model';

export const SAMPLE_NETWORKS: { [key: string]: Graph } = {
  simple: {
    nodes: [
      { id: 0, x: 100, y: 200, label: 'S' },
      { id: 1, x: 300, y: 100, label: 'A' },
      { id: 2, x: 300, y: 300, label: 'B' },
      { id: 3, x: 500, y: 100, label: 'C' },
      { id: 4, x: 500, y: 300, label: 'D' },
      { id: 5, x: 700, y: 200, label: 'T' }
    ],
    edges: [
      { from: 0, to: 1, capacity: 10, flow: 0 },
      { from: 0, to: 2, capacity: 10, flow: 0 },
      { from: 1, to: 2, capacity: 2, flow: 0 },
      { from: 1, to: 3, capacity: 4, flow: 0 },
      { from: 1, to: 4, capacity: 8, flow: 0 },
      { from: 2, to: 4, capacity: 9, flow: 0 },
      { from: 3, to: 5, capacity: 10, flow: 0 },
      { from: 4, to: 3, capacity: 6, flow: 0 },
      { from: 4, to: 5, capacity: 10, flow: 0 }
    ]
  },
  
  transportation: {
    nodes: [
      { id: 0, x: 100, y: 250, label: 'Factory' },
      { id: 1, x: 280, y: 120, label: 'Hub1' },
      { id: 2, x: 280, y: 250, label: 'Hub2' },
      { id: 3, x: 280, y: 380, label: 'Hub3' },
      { id: 4, x: 520, y: 150, label: 'City1' },
      { id: 5, x: 520, y: 350, label: 'City2' },
      { id: 6, x: 700, y: 250, label: 'Market' }
    ],
    edges: [
      { from: 0, to: 1, capacity: 15, flow: 0 },
      { from: 0, to: 2, capacity: 20, flow: 0 },
      { from: 0, to: 3, capacity: 12, flow: 0 },
      { from: 1, to: 4, capacity: 10, flow: 0 },
      { from: 1, to: 2, capacity: 5, flow: 0 },
      { from: 2, to: 4, capacity: 8, flow: 0 },
      { from: 2, to: 5, capacity: 12, flow: 0 },
      { from: 3, to: 5, capacity: 14, flow: 0 },
      { from: 4, to: 6, capacity: 15, flow: 0 },
      { from: 5, to: 6, capacity: 20, flow: 0 },
      { from: 4, to: 5, capacity: 7, flow: 0 }
    ]
  },
  
  complex: {
    nodes: [
      { id: 0, x: 80, y: 300, label: 'S' },
      { id: 1, x: 220, y: 150, label: '1' },
      { id: 2, x: 220, y: 300, label: '2' },
      { id: 3, x: 220, y: 450, label: '3' },
      { id: 4, x: 380, y: 100, label: '4' },
      { id: 5, x: 380, y: 250, label: '5' },
      { id: 6, x: 380, y: 400, label: '6' },
      { id: 7, x: 540, y: 150, label: '7' },
      { id: 8, x: 540, y: 350, label: '8' },
      { id: 9, x: 700, y: 300, label: 'T' }
    ],
    edges: [
      { from: 0, to: 1, capacity: 16, flow: 0 },
      { from: 0, to: 2, capacity: 13, flow: 0 },
      { from: 0, to: 3, capacity: 12, flow: 0 },
      { from: 1, to: 2, capacity: 10, flow: 0 },
      { from: 1, to: 4, capacity: 12, flow: 0 },
      { from: 2, to: 3, capacity: 9, flow: 0 },
      { from: 2, to: 5, capacity: 14, flow: 0 },
      { from: 3, to: 6, capacity: 16, flow: 0 },
      { from: 4, to: 5, capacity: 7, flow: 0 },
      { from: 4, to: 7, capacity: 20, flow: 0 },
      { from: 5, to: 4, capacity: 4, flow: 0 },
      { from: 5, to: 6, capacity: 8, flow: 0 },
      { from: 5, to: 7, capacity: 10, flow: 0 },
      { from: 6, to: 8, capacity: 15, flow: 0 },
      { from: 7, to: 8, capacity: 8, flow: 0 },
      { from: 7, to: 9, capacity: 10, flow: 0 },
      { from: 8, to: 9, capacity: 25, flow: 0 }
    ]
  },
  
  pipeline: {
    nodes: [
      { id: 0, x: 100, y: 300, label: 'Source' },
      { id: 1, x: 250, y: 200, label: 'P1' },
      { id: 2, x: 250, y: 400, label: 'P2' },
      { id: 3, x: 400, y: 150, label: 'P3' },
      { id: 4, x: 400, y: 300, label: 'P4' },
      { id: 5, x: 400, y: 450, label: 'P5' },
      { id: 6, x: 550, y: 250, label: 'P6' },
      { id: 7, x: 700, y: 300, label: 'Sink' }
    ],
    edges: [
      { from: 0, to: 1, capacity: 25, flow: 0 },
      { from: 0, to: 2, capacity: 30, flow: 0 },
      { from: 1, to: 3, capacity: 20, flow: 0 },
      { from: 1, to: 4, capacity: 15, flow: 0 },
      { from: 2, to: 4, capacity: 18, flow: 0 },
      { from: 2, to: 5, capacity: 22, flow: 0 },
      { from: 3, to: 6, capacity: 18, flow: 0 },
      { from: 4, to: 6, capacity: 25, flow: 0 },
      { from: 4, to: 7, capacity: 10, flow: 0 },
      { from: 5, to: 7, capacity: 20, flow: 0 },
      { from: 6, to: 7, capacity: 30, flow: 0 }
    ]
  }
};
