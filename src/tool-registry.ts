import type { ToolDefinition, ToolRegistry, AgentContext } from "./types.js";

export class SimpleToolRegistry implements ToolRegistry {
  private tools = new Map<string, ToolDefinition>();
  register(tool: ToolDefinition): void { this.tools.set(tool.name, tool); }
  get(name: string): ToolDefinition | undefined { return this.tools.get(name); }
  list(): ToolDefinition[] { return [...this.tools.values()]; }
  async execute(name: string, args: Record<string, unknown>, ctx: AgentContext): Promise<unknown> {
    const t = this.tools.get(name);
    if (!t) throw new Error(`Unknown tool: ${name}`);
    return t.handler(args, ctx);
  }
}