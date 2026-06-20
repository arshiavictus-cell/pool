@import "tailwindcss";

:root {
  font-family: 'Vazirmatn', system-ui, sans-serif;
  background: #ffffff;
  color: #1a1a2e;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #ffffff;
  color: #1a1a2e;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::selection {
  background: #2563eb20;
}

* {
  box-sizing: border-box;
}

.font-vazir {
  font-family: 'Vazirmatn', system-ui, sans-serif;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #94a3b8;
  border-radius: 99px;
}

/* Glass card */
.glass {
  background: rgba(255,255,255,0.85);
  border: 1px solid #e2e8f0;
  backdrop-filter: blur(16px);
}

/* Animated stripe */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(50%); }
}
.marquee-track {
  animation: marquee 40s linear infinite;
}

/* Live pulse */
@keyframes live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.85); }
}
.live-dot {
  animation: live-pulse 1.8s ease-in-out infinite;
}

/* Stat flash */
@keyframes flash-green {
  0% { background: #22c55e15; }
  100% { background: transparent; }
}
@keyframes flash-red {
  0% { background: #ef444415; }
  100% { background: transparent; }
}
.flash-up { animation: flash-green 0.8s ease-out; }
.flash-down { animation: flash-red 0.8s ease-out; }

/* Card hover */
.card-hover {
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px -6px rgba(0,0,0,0.08);
  border-color: #cbd5e1;
}

/* Table row hover */
tr.market-row:hover td {
  background: #f8fafc;
}

/* Badge style */
.badge-up {
  color: #16a34a;
  background: #16a34a10;
  border: 1px solid #16a34a30;
}
.badge-down {
  color: #dc2626;
  background: #dc262610;
  border: 1px solid #dc262630;
}
.badge-flat {
  color: #64748b;
  background: #64748b10;
  border: 1px solid #64748b20;
}

/* Nav tab active */
.tab-active {
  color: #2563eb;
  border-bottom: 2.5px solid #2563eb;
}

/* Search focus */
input:focus {
  outline: none;
  border-color: #2563eb !important;
  box-shadow: 0 0 0 3px #2563eb15;
}

/* Gold section bg */
.gold-bg {
  background: linear-gradient(135deg, #fffbeb, #fef3c7, #fffbeb);
  border: 1px solid #fde68a;
}

/* Crypto section bg */
.crypto-bg {
  background: linear-gradient(135deg, #eff6ff, #dbeafe, #eff6ff);
  border: 1px solid #bfdbfe;
}

/* Tabular nums */
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
