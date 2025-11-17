import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GraphVisualizerComponent } from './components/graph-visualizer.component';
import { Graph, AlgorithmResult, PathStep } from './models/graph.model';
import { MaxFlowSolver } from './services/max-flow.service';
import { SAMPLE_NETWORKS } from './data/sample-networks';

type AlgorithmType = 'ford-fulkerson' | 'edmonds-karp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, GraphVisualizerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  title = 'Max-Flow Visualizer';
  
  graph: Graph = JSON.parse(JSON.stringify(SAMPLE_NETWORKS['simple']));
  selectedAlgorithm: AlgorithmType = 'edmonds-karp';
  selectedNetwork = 'simple';
  
  source = 0;
  sink = 5;
  
  isRunning = false;
  isPaused = false;
  currentStep = 0;
  animationSpeed = 1000; // ms per step
  
  result: AlgorithmResult | null = null;
  currentHighlightedPath: number[] = [];
  
  networkOptions = [
    { value: 'simple', label: 'Simple Network' },
    { value: 'transportation', label: 'Transportation Network' },
    { value: 'complex', label: 'Complex Network' },
    { value: 'pipeline', label: 'Pipeline Network' }
  ];
  
  private animationInterval: any = null;

  ngOnInit(): void {
    console.log('[MaxFlow] AppComponent initialized');
  }

  loadNetwork(): void {
    this.reset();
    this.graph = JSON.parse(JSON.stringify(SAMPLE_NETWORKS[this.selectedNetwork]));
    
    // Set default source and sink
    this.source = 0;
    this.sink = this.graph.nodes.length - 1;
  }

  async runAlgorithm(): Promise<void> {
    if (this.source === -1 || this.sink === -1) {
      alert('Please select source and sink nodes');
      return;
    }
    
    if (this.source === this.sink) {
      alert('Source and sink must be different nodes');
      return;
    }
    
    this.reset();
    this.isRunning = true;
    
    const solver = new MaxFlowSolver(this.graph);
    
    if (this.selectedAlgorithm === 'ford-fulkerson') {
      this.result = solver.fordFulkerson(this.source, this.sink);
    } else {
      this.result = solver.edmondsKarp(this.source, this.sink);
    }
    
    // Animate through steps
    await this.animateSteps();
  }

  private async animateSteps(): Promise<void> {
    if (!this.result || this.result.steps.length === 0) {
      this.isRunning = false;
      return;
    }
    
    return new Promise((resolve) => {
      this.animationInterval = setInterval(() => {
        if (this.isPaused) return;
        
        if (this.currentStep < this.result!.steps.length) {
          const step = this.result!.steps[this.currentStep];
          this.currentHighlightedPath = step.path;
          
          // Update edge flows
          for (const edge of step.edges) {
            const graphEdge = this.graph.edges.find(
              e => e.from === edge.from && e.to === edge.to
            );
            if (graphEdge) {
              graphEdge.flow = edge.flow;
            }
          }
          
          this.currentStep++;
        } else {
          this.stopAnimation();
          resolve();
        }
      }, this.animationSpeed);
    });
  }

  pause(): void {
    this.isPaused = !this.isPaused;
  }

  reset(): void {
    this.stopAnimation();
    this.isRunning = false;
    this.isPaused = false;
    this.currentStep = 0;
    this.result = null;
    this.currentHighlightedPath = [];
    
    // Reset all flows to 0
    for (const edge of this.graph.edges) {
      edge.flow = 0;
    }
  }

  private stopAnimation(): void {
    if (this.animationInterval) {
      clearInterval(this.animationInterval);
      this.animationInterval = null;
    }
    this.isRunning = false;
  }

  onNodeSelected(nodeId: number): void {
    if (!this.isRunning) {
      // Toggle source/sink selection
      if (this.source === nodeId) {
        this.source = -1;
      } else if (this.sink === nodeId) {
        this.sink = -1;
      } else if (this.source === -1) {
        this.source = nodeId;
      } else if (this.sink === -1) {
        this.sink = nodeId;
      }
    }
  }

  getCurrentStepInfo(): string {
    if (!this.result || this.currentStep === 0) {
      return 'Click "Run Algorithm" to start';
    }
    
    if (this.currentStep > this.result.steps.length) {
      return `Algorithm complete! Maximum flow: ${this.result.maxFlow}`;
    }
    
    const step = this.result.steps[this.currentStep - 1];
    return `Step ${this.currentStep}/${this.result.steps.length}: Found path with bottleneck ${step.bottleneck}`;
  }

  getAlgorithmInfo(): string {
    if (this.selectedAlgorithm === 'ford-fulkerson') {
      return 'Ford-Fulkerson uses DFS to find augmenting paths. Time: O(E × max_flow)';
    } else {
      return 'Edmonds-Karp uses BFS to find shortest augmenting paths. Time: O(V × E²)';
    }
  }
}
