"use client";

import { useMemo } from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import type { LegalCase } from "@/lib/legal-case-schema";

type FlowData = {
  label: string;
  description: string;
  kind: "stage" | "result-positive" | "result-negative";
};

type LegalFlowNode = Node<FlowData, "legal">;

const nodeTypes = {
  legal: LegalNode,
};

export function FlowDiagram({ item }: { item: LegalCase }) {
  const { nodes, edges } = useMemo(() => {
    const stageNodes: LegalFlowNode[] = item.stages.map((stage, index) => ({
      id: stage.id,
      type: "legal",
      position: { x: index % 2 === 0 ? 80 : 430, y: index * 170 },
      data: {
        label: `${stage.order}. ${stage.title}`,
        description: stage.description,
        kind: "stage",
      },
    }));

    const resultY = item.stages.length * 170;
    const resultNodes: LegalFlowNode[] = [];
    const decisionChoices = item.stages.at(-1)?.choices ?? [];

    decisionChoices.forEach((choice, index) => {
      resultNodes.push({
        id: `result-${choice.id}`,
        type: "legal",
        position: { x: index === 0 ? 30 : 480, y: resultY },
        data: {
          label: choice.label,
          description: choice.result ?? choice.consequence,
          kind: index === 0 ? "result-positive" : "result-negative",
        },
      });
    });

    const sequentialEdges: Edge[] = item.stages.slice(0, -1).map((stage, index) => ({
      id: `edge-${stage.id}`,
      source: stage.id,
      target: item.stages[index + 1].id,
      animated: index === 0,
      markerEnd: { type: MarkerType.ArrowClosed },
      style: { strokeWidth: 2 },
    }));

    const lastStage = item.stages.at(-1);
    const branchEdges: Edge[] = lastStage
      ? lastStage.choices.map((choice, index) => ({
          id: `edge-${choice.id}`,
          source: lastStage.id,
          target: `result-${choice.id}`,
          label: index === 0 ? "Pilihan A" : "Pilihan B",
          markerEnd: { type: MarkerType.ArrowClosed },
          style: { strokeWidth: 2 },
        }))
      : [];

    return {
      nodes: [...stageNodes, ...resultNodes],
      edges: [...sequentialEdges, ...branchEdges],
    };
  }, [item]);

  return (
    <div className="h-[680px] overflow-hidden rounded-2xl border bg-muted/20">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.25}
        maxZoom={1.6}
        nodesDraggable
        nodesConnectable={false}
        proOptions={{ hideAttribution: true }}
        aria-label={`Diagram interaktif ${item.title}`}
      >
        <MiniMap pannable zoomable />
        <Controls showInteractive={false} />
        <Background gap={20} size={1} />
      </ReactFlow>
    </div>
  );
}

function LegalNode({ data }: NodeProps<LegalFlowNode>) {
  const resultClass =
    data.kind === "result-positive"
      ? "border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100"
      : data.kind === "result-negative"
        ? "border-rose-600 bg-rose-50 text-rose-950 dark:bg-rose-950 dark:text-rose-100"
        : "border-primary bg-background text-foreground";

  return (
    <div className={`w-[300px] rounded-xl border-2 p-4 shadow-lg ${resultClass}`}>
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <p className="text-sm font-bold leading-5">{data.label}</p>
      <p className="mt-2 text-xs leading-5 opacity-75">{data.description}</p>
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
}
