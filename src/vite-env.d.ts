// ============================================================
// VITE-ENV.D.TS — TypeScript declarations for Vite
// Prevents TS2882 error on CSS side-effect imports
// ============================================================

/// <reference types="vite/client" />

declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}