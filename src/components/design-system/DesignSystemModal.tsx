import React, { useState } from 'react';
import { X, Palette, Type, Layout, Sparkles, Smartphone, Check, Eye, Sliders, Layers } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface DesignSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignSystemModal: React.FC<DesignSystemModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'components' | 'layout' | 'motion' | 'responsive'>('colors');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0c1222] w-full max-w-4xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#060913]/60">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400">
                Sandhya Enterprises UI/UX Specification
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Step 1: Premium SaaS Design Architecture
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto text-xs font-semibold bg-white dark:bg-[#0c1222]">
          {[
            { id: 'colors', label: 'Color System (60-30-10)', icon: Palette },
            { id: 'typography', label: 'Typography Scale (2+1)', icon: Type },
            { id: 'components', label: 'Component Library', icon: Layers },
            { id: 'layout', label: 'Layout & Spatial Math', icon: Layout },
            { id: 'motion', label: 'Animation & Motion Curves', icon: Sparkles },
            { id: 'responsive', label: 'Mobile Responsive Specs', icon: Smartphone },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3.5 border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-600 dark:text-slate-300 flex-1">
          
          {/* 1. COLOR SYSTEM */}
          {activeTab === 'colors' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  60-30-10 Color System Architecture
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Disciplined distribution avoiding generic gradients: 60% dominant neutral canvas, 30% structural surfaces with hairline borders, and 10% high-intent action accents.
                </p>
              </div>

              {/* Swatches Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* 60% Canvas */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 bg-slate-50 dark:bg-[#060913]">
                  <div className="h-16 rounded-xl bg-slate-100 dark:bg-[#060913] border border-slate-300 dark:border-slate-800 flex items-center justify-center font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                    60% Neutral Canvas
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Canvas Deep Slate & Off-White</div>
                    <div className="font-mono text-[11px] text-slate-400 mt-0.5">Dark: #060913 · Light: #F8FAFC</div>
                    <p className="text-[11px] text-slate-500 mt-1">Clean, non-distracting foundation with zero saturated background bleed.</p>
                  </div>
                </div>

                {/* 30% Structural */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 bg-white dark:bg-[#0c1222]">
                  <div className="h-16 rounded-xl bg-slate-200 dark:bg-[#0c1222] border border-slate-300 dark:border-slate-700 flex items-center justify-center font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                    30% Structural Surfaces
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Surfaces & Hairlines</div>
                    <div className="font-mono text-[11px] text-slate-400 mt-0.5">Dark: #0C1222 · Hairline: rgba(255,255,255,0.08)</div>
                    <p className="text-[11px] text-slate-500 mt-1">Single-elevation depth, 1px subtle borders, no nested card clutter.</p>
                  </div>
                </div>

                {/* 10% Accent */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 bg-white dark:bg-[#0c1222]">
                  <div className="h-16 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white flex items-center justify-center font-mono text-[11px] font-bold shadow-md">
                    10% High-Intent Accent
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Brand Indigo & Electric Cyan</div>
                    <div className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 mt-0.5">Primary: #4F46E5 / #6366F1 · Cyan: #06B6D4</div>
                    <p className="text-[11px] text-slate-500 mt-1">Strictly allocated to CTAs, progress states, and verified milestones.</p>
                  </div>
                </div>

              </div>

              {/* Semantic Status Colors */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#141c33]/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-900 dark:text-white">Semantic Status Palette (WCAG AA Certified)</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span><strong>Success / Paid:</strong> #10B981</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span><strong>Pending Balance:</strong> #F59E0B</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-indigo-500" />
                    <span><strong>Active Milestone:</strong> #6366F1</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span><strong>Alert / Critical:</strong> #F43F5E</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. TYPOGRAPHY */}
          {activeTab === 'typography' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  The 2+1 Typographic Hierarchy
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Engineered with Plus Jakarta Sans (Display & Navigation), DM Sans (Body Prose), and JetBrains Mono (Financials & Tabular Numerals).
                </p>
              </div>

              <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
                
                <div className="pt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-mono text-slate-400 text-[11px] w-36 shrink-0">Display / Hero (48–60px)</span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    Sandhya Enterprises – Smart Digital Solutions
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-mono text-slate-400 text-[11px] w-36 shrink-0">Section Heading (28–36px)</span>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Transparent Milestone Architecture
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-mono text-slate-400 text-[11px] w-36 shrink-0">Subheading (18–20px)</span>
                  <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Web Solutions, Creative Services &amp; Business Systems
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-mono text-slate-400 text-[11px] w-36 shrink-0">Body Prose (14–16px)</span>
                  <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                    Order digital services online from anywhere in India with milestone escrow payments and live tracking. Work commences upon 50% advance payment settlement.
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <span className="font-mono text-slate-400 text-[11px] w-36 shrink-0">Tabular Metric (Monospace)</span>
                  <div className="font-mono text-xl font-extrabold text-indigo-600 dark:text-indigo-400 tabular-nums">
                    ₹1,999.00 · +91 8073407706 · Growing Startup
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 3. COMPONENT LIBRARY */}
          {activeTab === 'components' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Atomic Component Library
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Production-grade interactive controls adhering to zero-pill discipline and single-elevation depth.
                </p>
              </div>

              {/* Buttons Showcase */}
              <div className="space-y-3">
                <div className="font-semibold text-slate-700 dark:text-slate-300">Action Button Hierarchy</div>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all">
                    Primary CTA Button
                  </button>
                  <button className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-xs transition-all">
                    Secondary Dark/Light
                  </button>
                  <button className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-all">
                    Hairline Outline
                  </button>
                  <button className="px-4 py-2.5 rounded-xl text-indigo-600 dark:text-indigo-400 font-semibold text-xs hover:underline">
                    Ghost Link →
                  </button>
                </div>
              </div>

              {/* Form Controls */}
              <div className="space-y-3">
                <div className="font-semibold text-slate-700 dark:text-slate-300">Form Inputs & Selects</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    readOnly
                    value="Input text field (focused ring styling)"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-indigo-500"
                  />
                  <select
                    disabled
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs"
                  >
                    <option>Dropdown selector with custom arrow</option>
                  </select>
                </div>
              </div>

              {/* Metadata presentation (Zero-pill rule) */}
              <div className="space-y-2">
                <div className="font-semibold text-slate-700 dark:text-slate-300">Metadata Discipline (Zero-Pill Rule)</div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900 dark:text-white">Website Development</span>
                  <span aria-hidden="true">·</span>
                  <span>14 Days Turnaround</span>
                  <span aria-hidden="true">·</span>
                  <span>50% Advance Escrow</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">GST Verified</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. LAYOUT & SPATIAL MATH */}
          {activeTab === 'layout' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Spatial Math & Grid Alignment
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Baseline desktop canvas 1440px wide, 1200px container width, and mathematical padding ratios.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] space-y-2">
                  <div className="font-bold text-slate-900 dark:text-white">Nested Radius Formula</div>
                  <div className="font-mono text-indigo-600 dark:text-indigo-400 text-[11px]">
                    r_inner = r_outer - padding
                  </div>
                  <p className="text-slate-500 text-[11px]">
                    Prevents awkward visual gaps between cards and their inner elements (e.g. 24px outer card with 8px padding has 16px inner children).
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] space-y-2">
                  <div className="font-bold text-slate-900 dark:text-white">Container Padding Ratios</div>
                  <div className="font-mono text-indigo-600 dark:text-indigo-400 text-[11px]">
                    padding_outer ≥ gap_children (min 16px)
                  </div>
                  <p className="text-slate-500 text-[11px]">
                    Guarantees visual containment so child cards never crowd the edge of their parent viewports.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#141c33]/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                <strong>Top Bar Contract:</strong> Strictly 1-row, 3-zone layout (Zone 1: Brand Wordmark · Zone 2: 4–5 single-line navigation links · Zone 3: 1 primary action button + utility toggles).
              </div>
            </div>
          )}

          {/* 5. MOTION & ANIMATION */}
          {activeTab === 'motion' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Motion Budget & Settling Curves
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Smooth, snappy transitions that feel native and never block content availability.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Micro-Interaction Latency</div>
                    <div className="text-[11px] text-slate-500">Hover states, button clicks, and tab transitions settle in ≤ 200ms.</div>
                  </div>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-sm">200ms</span>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Easing Curve Formula</div>
                    <div className="text-[11px] font-mono text-slate-400">cubic-bezier(0.16, 1, 0.3, 1)</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">Ease-Out Smooth</span>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222]">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">Compositor-Only Rule</div>
                  <p className="text-slate-500 text-[11px]">
                    Only <code className="text-indigo-600 dark:text-indigo-400">transform</code>, <code className="text-indigo-600 dark:text-indigo-400">opacity</code>, and <code className="text-indigo-600 dark:text-indigo-400">filter</code> are animated. Layout properties (<code className="text-slate-400">width</code>, <code className="text-slate-400">height</code>, <code className="text-slate-400">margin</code>) are never animated on scroll or hover.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 6. MOBILE RESPONSIVE */}
          {activeTab === 'responsive' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Mobile & Tablet Responsive Standards
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Fluid adaptation across 375px mobile viewports, 768px tablets, and 1440px desktop workstations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] space-y-1">
                  <div className="text-lg font-bold text-slate-900 dark:text-white font-mono">≥ 44px</div>
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">Touch Target Size</div>
                  <p className="text-[10px] text-slate-500">All mobile buttons, inputs, and links comply with thumb ergonomics.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] space-y-1">
                  <div className="text-lg font-bold text-slate-900 dark:text-white font-mono">≤ 15%</div>
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">Sticky Cap</div>
                  <p className="text-[10px] text-slate-500">Total sticky header + CTA height never exceeds 15% of mobile viewport.</p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] space-y-1">
                  <div className="text-lg font-bold text-slate-900 dark:text-white font-mono">100% Zero-Clip</div>
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">Layout Integrity</div>
                  <p className="text-[10px] text-slate-500">Zero horizontal overflow scrolling on 375px phone screens.</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060913]/60 flex items-center justify-between text-xs">
          <div className="text-slate-500">
            Design tokens verified for Sandhya Enterprises · Online Services & Digital Solutions
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Close Specification Explorer
          </button>
        </div>

      </div>
    </div>
  );
};
