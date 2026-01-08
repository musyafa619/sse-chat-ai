import { ai } from "#/libs/ai";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { message } = await request.json();

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();

      const response = await ai.models.generateContentStream({
        model: "gemini-2.5-flash-lite",
        contents: message,
      });

      for await (const chunk of response) {
        const text = chunk.text;
        if (!text) continue;

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(text)}\n\n`));
      }

      controller.enqueue(encoder.encode("data: [DONE]\n\n"));

      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
