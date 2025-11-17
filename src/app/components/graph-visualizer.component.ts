import { Component, ElementRef, ViewChild, Input, Output, EventEmitter, AfterViewInit, OnChanges } from '@angular/core';
import { Node, Edge, Graph } from '../models/graph.model';

@Component({
  selector: 'app-graph-visualizer',
  standalone: true,
  template: `
    <canvas #canvas
      (mousedown)="onMouseDown($event)"
      (mousemove)="onMouseMove($event)"
      (mouseup)="onMouseUp($event)"
      style="border: 2px solid #333; cursor: crosshair; background: #f5f5f5;">
    </canvas>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class GraphVisualizerComponent implements AfterViewInit, OnChanges {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @Input() graph!: Graph;
  @Input() width = 800;
  @Input() height = 600;
  @Input() highlightedPath: number[] = [];
  @Input() source = -1;
  @Input() sink = -1;
  @Output() nodeSelected = new EventEmitter<number>();

  private ctx!: CanvasRenderingContext2D;
  private draggedNode: Node | null = null;
  private readonly nodeRadius = 25;

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = this.width;
    canvas.height = this.height;
    this.ctx = canvas.getContext('2d')!;
    this.draw();
  }

  ngOnChanges(): void {
    if (this.ctx) {
      this.draw();
    }
  }

  private draw(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Draw edges
    for (const edge of this.graph.edges) {
      this.drawEdge(edge);
    }
    
    // Draw nodes
    for (const node of this.graph.nodes) {
      this.drawNode(node);
    }
  }

  private drawEdge(edge: Edge): void {
    const fromNode = this.graph.nodes[edge.from];
    const toNode = this.graph.nodes[edge.to];
    
    if (!fromNode || !toNode) return;
    
    const isHighlighted = this.isEdgeInPath(edge);
    
    // Calculate arrow position (offset from target node)
    const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
    const endX = toNode.x - this.nodeRadius * Math.cos(angle);
    const endY = toNode.y - this.nodeRadius * Math.sin(angle);
    
    // Draw line
    this.ctx.beginPath();
    this.ctx.moveTo(fromNode.x, fromNode.y);
    this.ctx.lineTo(endX, endY);
    this.ctx.strokeStyle = isHighlighted ? '#ff6b6b' : '#333';
    this.ctx.lineWidth = isHighlighted ? 4 : 2;
    this.ctx.stroke();
    
    // Draw arrow head
    this.drawArrowHead(endX, endY, angle, isHighlighted);
    
    // Draw capacity/flow label
    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    this.ctx.fillStyle = isHighlighted ? '#ff6b6b' : '#333';
    this.ctx.font = 'bold 14px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    const flowText = edge.flow !== undefined ? `${edge.flow}/${edge.capacity}` : `${edge.capacity}`;
    
    // Background for text
    const metrics = this.ctx.measureText(flowText);
    this.ctx.fillStyle = '#fff';
    this.ctx.fillRect(midX - metrics.width / 2 - 3, midY - 8, metrics.width + 6, 16);
    
    this.ctx.fillStyle = isHighlighted ? '#ff6b6b' : '#333';
    this.ctx.fillText(flowText, midX, midY);
  }

  private drawArrowHead(x: number, y: number, angle: number, highlighted: boolean): void {
    const headLength = 15;
    const headAngle = Math.PI / 6;
    
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(
      x - headLength * Math.cos(angle - headAngle),
      y - headLength * Math.sin(angle - headAngle)
    );
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(
      x - headLength * Math.cos(angle + headAngle),
      y - headLength * Math.sin(angle + headAngle)
    );
    this.ctx.strokeStyle = highlighted ? '#ff6b6b' : '#333';
    this.ctx.lineWidth = highlighted ? 4 : 2;
    this.ctx.stroke();
  }

  private drawNode(node: Node): void {
    const isSource = node.id === this.source;
    const isSink = node.id === this.sink;
    const isInPath = this.highlightedPath.includes(node.id);
    
    // Draw circle
    this.ctx.beginPath();
    this.ctx.arc(node.x, node.y, this.nodeRadius, 0, 2 * Math.PI);
    
    if (isSource) {
      this.ctx.fillStyle = '#4CAF50';
    } else if (isSink) {
      this.ctx.fillStyle = '#2196F3';
    } else if (isInPath) {
      this.ctx.fillStyle = '#ff9800';
    } else {
      this.ctx.fillStyle = '#fff';
    }
    
    this.ctx.fill();
    this.ctx.strokeStyle = isInPath ? '#ff6b6b' : '#333';
    this.ctx.lineWidth = isInPath ? 3 : 2;
    this.ctx.stroke();
    
    // Draw label
    this.ctx.fillStyle = (isSource || isSink || isInPath) ? '#fff' : '#333';
    this.ctx.font = 'bold 16px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(node.label, node.x, node.y);
  }

  private isEdgeInPath(edge: Edge): boolean {
    if (this.highlightedPath.length < 2) return false;
    
    for (let i = 0; i < this.highlightedPath.length - 1; i++) {
      if (this.highlightedPath[i] === edge.from && this.highlightedPath[i + 1] === edge.to) {
        return true;
      }
    }
    return false;
  }

  onMouseDown(event: MouseEvent): void {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const clickedNode = this.findNodeAt(x, y);
    if (clickedNode) {
      this.draggedNode = clickedNode;
      this.nodeSelected.emit(clickedNode.id);
    }
  }

  onMouseMove(event: MouseEvent): void {
    if (this.draggedNode) {
      const rect = this.canvasRef.nativeElement.getBoundingClientRect();
      this.draggedNode.x = event.clientX - rect.left;
      this.draggedNode.y = event.clientY - rect.top;
      this.draw();
    }
  }

  onMouseUp(event: MouseEvent): void {
    this.draggedNode = null;
  }

  private findNodeAt(x: number, y: number): Node | null {
    for (const node of this.graph.nodes) {
      const distance = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
      if (distance <= this.nodeRadius) {
        return node;
      }
    }
    return null;
  }
}
