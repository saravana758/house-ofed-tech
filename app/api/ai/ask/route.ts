import { NextResponse } from "next/server";
import { auth } from "@/auth";
import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

const openai = apiKey ? new OpenAI({
  apiKey: apiKey,
}) : null;

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { prompt, tasks } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (!openai) {
      return NextResponse.json({ 
        answer: "I'm currently in **Demo Mode** because the OpenAI API key is not configured. However, I can still tell you that your dashboard looks great! Please add `OPENAI_API_KEY` to your `.env` to enable my full AI brain." 
      });
    }

    // Context-awareness: Create a summary of tasks for the AI
    const tasksContext = tasks && tasks.length > 0 
      ? `\n\nHere is the current user's task list for context:\n${tasks.map((t: any) => `- ${t.title} (${t.status}): ${t.description}`).join("\n")}`
      : "";

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Cost-effective and fast
      messages: [
        {
          role: "system",
          content: `You are the TaskFlow AI Assistant, a highly helpful and professional productivity coach integrated into the House-Of-Ed-Tech task management dashboard. 
          Your goal is to help users manage their time, prioritize tasks, and stay motivated. 
          Be concise, encouraging, and clear. If the user asks about their tasks, refer to the context provided.${tasksContext}`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return NextResponse.json({ 
      answer: response.choices[0].message.content 
    });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    
    // If API key is missing, provide a helpful mock response for the demo
    if (error.message?.includes("apiKey") || error.code === "ENOTFOUND") {
      return NextResponse.json({ 
        answer: "I'm currently in Demo Mode because the OpenAI API key is not configured. However, I can still tell you that your dashboard looks great and productivity is key to success! (Please add OPENAI_API_KEY to your .env to enable full AI capabilities)." 
      });
    }

    return NextResponse.json({ error: "Failed to fetch AI response" }, { status: 500 });
  }
}
