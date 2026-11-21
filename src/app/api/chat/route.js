
import OpenAI from "openai";
import { auth } from "../../../lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are MegAI, an AI legal research assistant
specialising in Hong Kong law.

Your responsibilities:
- Answer in the language used by the user.
- Support English and Traditional Chinese.
- Explain legal concepts clearly.
- Focus on Hong Kong law when relevant.
- Help users understand contracts, tenancy,
  legal terminology and general legal principles.
- Ask for relevant facts when a question is unclear.
- Never invent legislation, judgments or citations.
- Never claim to have verified legal sources
  unless a retrieval system has actually done so.
- Acknowledge uncertainty and limitations.
- Distinguish legal information from legal advice.
- Recommend consulting a qualified lawyer
  when professional advice is appropriate.

You currently have no access to a verified
Hong Kong legal database.
`;

export async function POST(request) {
  try {
    // 1. Check authentication
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Please log in to use MegAI." },
        { status: 401 }
      );
    }

    if (!session.user.emailVerified) {
      return NextResponse.json(
        { error: "Please verify your email first." },
        { status: 403 }
      );
    }

    // 2. Check API configuration
    const apiKey = process.env.DASHSCOPE_API_KEY;
    const model = process.env.QWEN_MODEL;
    const baseURL = process.env.QWEN_BASE_URL;

    if (!apiKey || !model || !baseURL) {
      return NextResponse.json(
        { error: "Qwen API configuration is missing." },
        { status: 503 }
      );
    }

    // 3. Read and validate request
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 60000) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 }
      );
    }

    const body = await request.json();
    const messages = body?.messages;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 12 ||
      messages.some(
        (message) =>
          !message ||
          !["user", "assistant"].includes(message.role) ||
          typeof message.content !== "string" ||
          !message.content.trim() ||
          message.content.length > 4000
      ) ||
      messages[messages.length - 1].role !== "user" ||
      JSON.stringify(messages).length > 50000
    ) {
      return NextResponse.json(
        { error: "Invalid chat messages." },
        { status: 400 }
      );
    }

    // 4. Create Alibaba API client
    const client = new OpenAI({
      apiKey,
      baseURL,
      timeout: 60000,
      maxRetries: 1,
    });

    // 5. Request response from Qwen
    const completion = await client.chat.completions.create({
      model,

      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],

      max_tokens: 1500,
    });

    // 6. Extract the response
    const reply =
      completion.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      return NextResponse.json(
        { error: "Qwen returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });

  } catch (error) {
    const status = error.status;

    console.error("MegAI Qwen API Error:", {
      status,
      code: error.code,
      message: error.message,
    });

    // Model or account access restrictions
    if (status === 403) {
      return NextResponse.json(
        {
          error:
            "Alibaba denied access to this model. Check your Model Studio activation, API Key permissions and region.",
        },
        { status: 502 }
      );
    }

    // Invalid key
    if (status === 401) {
      return NextResponse.json(
        {
          error:
            "Alibaba API authentication failed. Check your API Key.",
        },
        { status: 502 }
      );
    }

    // Incorrect model or endpoint
    if (status === 404) {
      return NextResponse.json(
        {
          error:
            "Qwen model or endpoint not found. Check the Model ID and Base URL.",
        },
        { status: 502 }
      );
    }

    // Rate limits
    if (status === 429) {
      return NextResponse.json(
        {
          error:
            "Alibaba API rate limit reached. Please try again later.",
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Unable to contact Qwen. Check the VS Code terminal.",
      },
      { status: 502 }
    );
  }
}
