import type { Agent } from "./agent.js";
import type { AgentRegistry } from "./types.js";

export class SimpleAgentRegistry implements AgentRegistry {
  private agents = new Map<string, Agent>();
  register(agent: unknown): void { this.agents.set((agent as Agent).name, agent as Agent); }
  get(name: string): unknown { return this.agents.get(name); }
  list(): unknown[] { return [...this.agents.values()]; }
}