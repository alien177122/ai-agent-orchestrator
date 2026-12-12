import type { Agent } from "./agent.js";

export class Orchestrator {
  constructor(private agents: Agent[]) {}

  async runSequential(input: string): Promise<string[]> {
    const results: string[] = [];
    let current = input;
    for (const agent of this.agents) {
      const r = await agent.run(current);
      results.push(r);
      current = r;
    }
    return results;
  }

  async runParallel(input: string): Promise<string[]> {
    return Promise.all(this.agents.map(a => a.run(input)));
  }

  async runPipeline(input: string, order: string[], registry: { get(name: string): Agent | undefined }): Promise<string[]> {
    const results: string[] = [];
    let current = input;
    for (const name of order) {
      const agent = registry.get(name);
      if (!agent) throw new Error(`Unknown agent: ${name}`);
      const r = await agent.run(current);
      results.push(r);
      current = r;
    }
    return results;
  }
}