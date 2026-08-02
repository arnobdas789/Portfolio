"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Cpu, Network, Zap, ShieldCheck } from "lucide-react";

type RoutingAlgorithm = 'BARL' | 'Dijkstra' | 'ECMP' | 'DQN';

interface NetworkNode {
  id: number;
  x: number;
  y: number;
  tier: 1 | 2 | 3; // Tier 1: Backbone, Tier 2: Regional, Tier 3: Access
  name: string;
}

interface Link {
  source: number;
  target: number;
  cost: number;
  latency: number;
  active: boolean;
}

interface Packet {
  id: number;
  path: number[];
  currentStep: number;
  progress: number;
  color: string;
}

export default function BarlTopologySimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [algorithm, setAlgorithm] = useState<RoutingAlgorithm>('BARL');
  const [isPlaying, setIsPlaying] = useState(true);
  const [stats, setStats] = useState({
    avgLatency: '14.2 ms',
    transitCost: '$0.042 / GB',
    slaCompliance: '99.4%',
    nodesActive: '552 Topology'
  });

  // Algorithm benchmarks update
  useEffect(() => {
    switch (algorithm) {
      case 'BARL':
        setStats({
          avgLatency: '12.8 ms',
          transitCost: '$0.028 / GB',
          slaCompliance: '99.8%',
          nodesActive: '552 DDQN Optimized'
        });
        break;
      case 'Dijkstra':
        setStats({
          avgLatency: '15.4 ms',
          transitCost: '$0.065 / GB',
          slaCompliance: '94.2%',
          nodesActive: '552 Static Hops'
        });
        break;
      case 'ECMP':
        setStats({
          avgLatency: '16.8 ms',
          transitCost: '$0.058 / GB',
          slaCompliance: '92.6%',
          nodesActive: '552 Equal-Cost'
        });
        break;
      case 'DQN':
        setStats({
          avgLatency: '14.1 ms',
          transitCost: '$0.039 / GB',
          slaCompliance: '97.1%',
          nodesActive: '552 Standard Q'
        });
        break;
    }
  }, [algorithm]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    const height = (canvas.height = 360);

    // Generate 552 topology representation nodes
    const nodeCount = 38; // Rendered visible topology cluster representation
    const nodes: NetworkNode[] = [];

    // Tier 1 Core Backbone (Center circle)
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      nodes.push({
        id: i,
        x: width / 2 + Math.cos(angle) * 75,
        y: height / 2 + Math.sin(angle) * 60,
        tier: 1,
        name: `Core-IX-${i + 1}`
      });
    }

    // Tier 2 Regional Topologies (Middle ring)
    for (let i = 6; i < 18; i++) {
      const angle = ((i - 6) / 12) * Math.PI * 2;
      nodes.push({
        id: i,
        x: width / 2 + Math.cos(angle) * 160,
        y: height / 2 + Math.sin(angle) * 120,
        tier: 2,
        name: `Reg-ISP-${i}`
      });
    }

    // Tier 3 Local Access Edge (Outer boundary)
    for (let i = 18; i < nodeCount; i++) {
      const angle = ((i - 18) / 20) * Math.PI * 2;
      nodes.push({
        id: i,
        x: width / 2 + Math.cos(angle) * 260,
        y: height / 2 + Math.sin(angle) * 155,
        tier: 3,
        name: `Access-${i}`
      });
    }

    // Connect topology links
    const links: Link[] = [];
    // Core interconnects
    for (let i = 0; i < 6; i++) {
      links.push({
        source: i,
        target: (i + 1) % 6,
        cost: 10,
        latency: 2,
        active: true
      });
    }
    // Core to Regional
    for (let i = 6; i < 18; i++) {
      const coreTarget = i % 6;
      links.push({
        source: coreTarget,
        target: i,
        cost: 25,
        latency: 5,
        active: true
      });
    }
    // Regional to Access
    for (let i = 18; i < nodeCount; i++) {
      const regTarget = 6 + (i % 12);
      links.push({
        source: regTarget,
        target: i,
        cost: 40,
        latency: 12,
        active: true
      });
    }

    // Active traffic packets
    let packets: Packet[] = [];
    const createPacket = () => {
      const start = Math.floor(18 + Math.random() * 20); // Edge node
      const target = Math.floor(18 + Math.random() * 20);
      const coreMid = Math.floor(Math.random() * 6);
      
      const path = [start, 6 + (start % 12), coreMid, 6 + (target % 12), target];
      const color = algorithm === 'BARL' ? '#22d3ee' : algorithm === 'DQN' ? '#a855f7' : '#e2e8f0';

      return {
        id: Math.random(),
        path,
        currentStep: 0,
        progress: 0,
        color
      };
    };

    for (let i = 0; i < 12; i++) {
      packets.push(createPacket());
    }

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Links
      links.forEach(link => {
        const sourceNode = nodes[link.source];
        const targetNode = nodes[link.target];

        ctx.beginPath();
        ctx.moveTo(sourceNode.x, sourceNode.y);
        ctx.lineTo(targetNode.x, targetNode.y);

        const isCore = sourceNode.tier === 1 && targetNode.tier === 1;
        ctx.strokeStyle = isCore ? 'rgba(168, 85, 247, 0.4)' : 'rgba(6, 182, 212, 0.2)';
        ctx.lineWidth = isCore ? 2 : 1;
        ctx.stroke();
      });

      // Draw Nodes
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.tier === 1 ? 6 : node.tier === 2 ? 4 : 3, 0, Math.PI * 2);

        if (node.tier === 1) {
          ctx.fillStyle = '#a855f7';
          ctx.shadowColor = '#a855f7';
          ctx.shadowBlur = 10;
        } else if (node.tier === 2) {
          ctx.fillStyle = '#06b6d4';
          ctx.shadowColor = '#06b6d4';
          ctx.shadowBlur = 6;
        } else {
          ctx.fillStyle = '#64748b';
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Update & Draw Packets if playing
      if (isPlaying) {
        packets.forEach(p => {
          p.progress += algorithm === 'BARL' ? 0.04 : 0.025;
          if (p.progress >= 1) {
            p.progress = 0;
            p.currentStep++;
            if (p.currentStep >= p.path.length - 1) {
              // Reset packet
              const newP = createPacket();
              p.path = newP.path;
              p.currentStep = 0;
            }
          }

          const fromNode = nodes[p.path[p.currentStep]];
          const toNode = nodes[p.path[p.currentStep + 1]];

          if (fromNode && toNode) {
            const px = fromNode.x + (toNode.x - fromNode.x) * p.progress;
            const py = fromNode.y + (toNode.y - fromNode.y) * p.progress;

            ctx.beginPath();
            ctx.arc(px, py, algorithm === 'BARL' ? 4 : 3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [algorithm, isPlaying]);

  return (
    <div className="space-y-4">
      {/* Topology Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-gray-950/80 border border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-cyan-400" />
          <span className="text-gray-300 font-bold">ISP Topology Simulator:</span>
        </div>

        {/* Algorithm Selectors */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(['BARL', 'DQN', 'Dijkstra', 'ECMP'] as RoutingAlgorithm[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setAlgorithm(mode)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                algorithm === mode
                  ? 'bg-purple-600 text-white font-bold shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  : 'bg-gray-900 text-gray-400 hover:text-white'
              }`}
            >
              {mode} {mode === 'BARL' && '(Double DQN)'}
            </button>
          ))}
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-lg bg-gray-900 border border-white/10 text-cyan-400 hover:text-white"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      {/* Canvas Viewport */}
      <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 bg-[#020612] shadow-2xl">
        <canvas ref={canvasRef} className="w-full h-[360px] block" />

        {/* Overlay Badges */}
        <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-black/80 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Active Algorithm: {algorithm}</span>
          </span>
        </div>
      </div>

      {/* Benchmark Metric Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1">
          <span className="text-gray-400 text-[10px]">Avg Latency</span>
          <p className="text-cyan-300 font-bold text-sm">{stats.avgLatency}</p>
        </div>
        <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1">
          <span className="text-gray-400 text-[10px]">Transit Cost / GB</span>
          <p className="text-purple-300 font-bold text-sm">{stats.transitCost}</p>
        </div>
        <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1">
          <span className="text-gray-400 text-[10px]">SLA Adherence</span>
          <p className="text-emerald-400 font-bold text-sm">{stats.slaCompliance}</p>
        </div>
        <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1">
          <span className="text-gray-400 text-[10px]">Graph Topology</span>
          <p className="text-gray-200 font-bold text-xs">{stats.nodesActive}</p>
        </div>
      </div>
    </div>
  );
}
