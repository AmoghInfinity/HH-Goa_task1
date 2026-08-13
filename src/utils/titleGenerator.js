// Fun Builder Titles & Presets for HH Goa 2026

export const TITLES_PRESETS = [
  "Terminal Warlord",
  "Kernel Sorcerer",
  "Vite Whisperer",
  "Zero-Knowledge Deity",
  "RAG Pipeline Architect",
  "Fullstack Alchemist",
  "Pixel Virtuoso",
  "Autonomous Agent Summoner",
  "Solidity Specialist",
  "Distributed Systems Overlord",
  "Rust Connoisseur",
  "Vibe Coder Extraordinaire",
  "Latency Destroyer",
  "Bytecode Mystic",
  "CUDA Architect",
  "Goa Beachside Hacker",
  "LLM Prompt Optimizer",
  "High-Frequency Shipper"
];

export const STACK_OPTIONS = [
  "Fullstack (React + Node)",
  "AI / LLM & RAG",
  "Systems & Rust / C++",
  "Web3 & Smart Contracts",
  "Design Technologist / UI",
  "Backend & Distributed Infra",
  "Mobile & Cross-Platform",
  "DevOps & Security"
];

export const CAFFEINE_FUELS = [
  "South Indian Filter Kaapi ☕",
  "Double Espresso + Coconut Water 🥥",
  "Cold Brew + Monster Energy ⚡",
  "Matcha Latte & Sea Salt 🍵",
  "Goan Feni & Espresso Tonic 🍹",
  "Pure Midnight Adrenaline 🌙"
];

export const GOA_LOCATIONS = [
  "Arambol Sunset Point 🌅",
  "Anjuna Cliffside Shack 🏝️",
  "Palolem Beach Workstation 🌴",
  "Morjim Coconut Grove 🥥",
  "Fontainhas Studio HQ 🎨"
];

export function getRandomTitle() {
  const index = Math.floor(Math.random() * TITLES_PRESETS.length);
  return TITLES_PRESETS[index];
}
