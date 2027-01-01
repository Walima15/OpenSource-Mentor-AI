/** Hosted demo: no FastAPI, no Ollama, no GitHub token. */

export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_OSMA_DEMO === "true";
}

export const DEMO_WORKSPACE_PREFIX = "demo-";

export function demoWorkspaceId(slug: string): string {
  return `${DEMO_WORKSPACE_PREFIX}${slug}`;
}
