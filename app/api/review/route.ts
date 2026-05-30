import { buildReviewPrompt } from "@/lib/prompts";

export const runtime = "edge";

export async function POST(req: Request) {
  const { code, language, apiKey: bodyKey } = await req.json();

  if (!code?.trim()) {
    return new Response("No code provided", { status: 400 });
  }

  const resolvedApiKey =
    process.env.GROQ_API_KEY?.trim() || bodyKey?.trim();
  if (!resolvedApiKey) {
    return new Response(
      "No API key found. Set GROQ_API_KEY in .env.local (free key at console.groq.com)",
      { status: 500 },
    );
  }

  let groqRes: Response;
  try {
    groqRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resolvedApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "user", content: buildReviewPrompt(code, language) },
          ],
          stream: true,
          max_tokens: 2048,
        }),
      },
    );
  } catch {
    return new Response("Failed to reach Groq API. Check your internet connection.", { status: 500 });
  }

  if (!groqRes.ok) {
    const body = await groqRes.text();
    let message = "Review request failed";
    try {
      const json = JSON.parse(body);
      const err = json?.error?.message ?? "";
      if (groqRes.status === 401) {
        message = "Invalid Groq API key. Get a free one at console.groq.com";
      } else if (groqRes.status === 429) {
        message = "Rate limit reached. Wait a moment and try again.";
      } else {
        message = err || message;
      }
    } catch {}
    return new Response(message, { status: 500 });
  }

  // Parse Groq's SSE stream and forward plain text chunks
  const readable = new ReadableStream({
    async start(controller) {
      const reader = groqRes.body!.getReader();
      const dec = new TextDecoder();
      let buf = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const text: string | undefined =
                parsed?.choices?.[0]?.delta?.content;
              if (text) {
                controller.enqueue(new TextEncoder().encode(text));
              }
            } catch {}
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
