export interface LLMMessage { role: "system" | "user" | "assistant" | "tool"; content: string; name?: string; }
export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  handler: (args: Record<string, unknown>, ctx: AgentContext) => Promise<unknown> | unknown;
}
export interface AgentContext {
  memory: Memory;
  tools: ToolRegistry;
  agents: AgentRegistry;
}
export interface Memory {
  get(key: string): unknown;
  set(key: string, value: unknown): void;
  all(): Record<string, unknown>;
}
export interface ToolRegistry {
  register(tool: ToolDefinition): void;
  get(name: string): ToolDefinition | undefined;
  list(): ToolDefinition[];
  execute(name: string, args: Record<string, unknown>, ctx: AgentContext): Promise<unknown>;
}
export interface AgentRegistry {
  register(agent: unknown): void;
  get(name: string): unknown;
  list(): unknown[];
}