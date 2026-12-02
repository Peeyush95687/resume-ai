import "server-only";
import OpenAI from "openai";

/**
 * Multi-provider LLM router with automatic fallback.
 *
 * Every provider below speaks the OpenAI chat-completions format, so one SDK
 * talks to all of them. We try them in order; if one fails (rate limit, outage,
 * bad JSON...) we move on to the next. Providers without an API key are skipped.
 *
 * - "custom" lets you point at any OpenAI-compatible server, for example
 *   FreeLLMAPI running locally (http://localhost:3001/v1).
 * - Groq, Gemini and OpenRouter all have free tiers and work on Vercel.
 */

type Provider = {
  name: string;
  baseURL: string;
  apiKey?: string;
  model: string;
  /** Provider supports `response_format: { type: "json_object" }` */
  jsonMode: boolean;
};

function getProviders(): Provider[] {
  const env = process.env;
  const all: Provider[] = [
    {
      name: "custom",
      baseURL: env.LLM_BASE_URL ?? "",
      apiKey: env.LLM_BASE_URL ? env.LLM_API_KEY : undefined,
      model: env.LLM_MODEL ?? "auto",
      jsonMode: false,
    },
    {
      name: "groq",
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: env.GROQ_API_KEY,
      model: env.GROQ_MODEL ?? "openai/gpt-oss-120b",
      jsonMode: true,
    },
    {
      name: "gemini",
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
      apiKey: env.GEMINI_API_KEY,
      model: env.GEMINI_MODEL ?? "gemini-flash-latest",
      jsonMode: true,
    },
    {
      name: "openrouter",
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: env.OPENROUTER_API_KEY,
      model: env.OPENROUTER_MODEL ?? "openai/gpt-oss-20b:free",
      jsonMode: false,
    },
  ];
  return all.filter((p) => p.apiKey && p.baseURL);
}

export type ChatMessage = { role: "system" | "user"; content: string };

/**
 * Ask the AI for a JSON answer. `parse` validates the reply; if it throws,
 * the next provider is tried. Returns the parsed value and who answered.
 */
export async function askAIForJSON<T>(
  messages: ChatMessage[],
  parse: (raw: unknown) => T,
): Promise<{ data: T; provider: string }> {
  const providers = getProviders();
  if (providers.length === 0) {
    throw new Error(
      "No AI provider configured. Add GROQ_API_KEY, GEMINI_API_KEY or OPENROUTER_API_KEY to .env",
    );
  }

  const errors: string[] = [];

  for (const p of providers) {
    try {
      const client = new OpenAI({
        baseURL: p.baseURL,
        apiKey: p.apiKey,
        timeout: 45_000,
        maxRetries: 0, // we do our own fallback instead of retrying
      });

      const res = await client.chat.completions.create({
        model: p.model,
        messages,
        temperature: 0.3,
        ...(p.jsonMode ? { response_format: { type: "json_object" as const } } : {}),
      });

      const text = res.choices[0]?.message?.content ?? "";
      const data = parse(extractJSON(text));
      return { data, provider: `${p.name}/${p.model}` };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[ai] ${p.name} failed: ${msg}`);
      errors.push(`${p.name}: ${msg}`);
    }
  }

  throw new Error(`All AI providers failed.\n${errors.join("\n")}`);
}

/** Models sometimes wrap JSON in ```json fences or add text around it. */
function extractJSON(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("AI reply contained no JSON");
  return JSON.parse(text.slice(start, end + 1));
}
