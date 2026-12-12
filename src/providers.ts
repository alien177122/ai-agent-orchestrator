import type { LLMMessage } from "./types.js";

export interface ProviderResult { content: string; toolCalls?: { name: string; args: Record<string, unknown> }[]; }

export interface Provider {
  complete(messages: LLMMessage[], opts?: { tools?: unknown[]; model?: string; temperature?: number }): Promise<ProviderResult>;
}

export class OpenAIProvider implements Provider {
  constructor(private apiKey: string, private model = "gpt-4o-mini", private baseUrl = "https://api.openai.com/v1") {}
  async complete(messages: LLMMessage[], opts?: { tools?: unknown[]; model?: string; temperature?: number }): Promise<ProviderResult> {
    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${this.apiKey}` },
      body: JSON.stringify({ model: opts?.model ?? this.model, messages, temperature: opts?.temperature ?? 0.3, tools: opts?.tools }),
    });
    if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
    const json = await res.json() as { choices: { message: { content: string | null; tool_calls?: { function: { name: string; arguments: string } }[] } }[] };
    const msg = json.choices[0].message;
    const toolCalls = msg.tool_calls?.map(tc => ({ name: tc.function.name, args: JSON.parse(tc.function.arguments || "{}") }));
    return { content: msg.content ?? "", toolCalls };
  }
}