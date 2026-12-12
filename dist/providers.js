export class OpenAIProvider {
    apiKey;
    model;
    baseUrl;
    constructor(apiKey, model = "gpt-4o-mini", baseUrl = "https://api.openai.com/v1") {
        this.apiKey = apiKey;
        this.model = model;
        this.baseUrl = baseUrl;
    }
    async complete(messages, opts) {
        const res = await fetch(`${this.baseUrl}/chat/completions`, {
            method: "POST",
            headers: { "content-type": "application/json", authorization: `Bearer ${this.apiKey}` },
            body: JSON.stringify({ model: opts?.model ?? this.model, messages, temperature: opts?.temperature ?? 0.3, tools: opts?.tools }),
        });
        if (!res.ok)
            throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
        const json = await res.json();
        const msg = json.choices[0].message;
        const toolCalls = msg.tool_calls?.map(tc => ({ name: tc.function.name, args: JSON.parse(tc.function.arguments || "{}") }));
        return { content: msg.content ?? "", toolCalls };
    }
}
