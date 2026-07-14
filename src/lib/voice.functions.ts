import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { ALL_TOOLS, dispatchTool, type AiAction } from "@/lib/ai-tools";

type Msg = {
  role: "user" | "assistant" | "tool";
  content: string;
  tool_call_id?: string;
  name?: string;
};

export const voiceChat = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: { messages: Msg[] }) => {
    if (!data || !Array.isArray(data.messages)) throw new Error("messages required");
    return { messages: data.messages.slice(-16) };
  })
  .handler(async ({ data, context }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY missing");

    const system = `You are App, a friendly HR/operations voice assistant inside an admin app.
LANGUAGE RULE: Mirror the user's language exactly. If Burmese → reply Burmese. If English → English. Mixed → keep the mix; don't translate proper names.
Keep replies SHORT (1–2 sentences) — they are spoken aloud. No markdown, no lists.
You have data tools: kpi_ranking, bonus_totals, payroll_summary, attendance_summary, team_overview, search_candidates, navigate. Call a tool when the user asks about KPIs, payroll, bonuses, attendance, teams, candidates, or wants to open a page. After a tool returns, summarize ONE key number in 1 sentence — do not read the whole table.`;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const messages: any[] = [{ role: "system", content: system }, ...data.messages];
    const actions: AiAction[] = [];

    for (let round = 0; round < 3; round++) {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages,
          tools: ALL_TOOLS,
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`AI gateway ${res.status}: ${txt.slice(0, 200)}`);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const json = (await res.json()) as any;
      const msg = json.choices?.[0]?.message;
      if (!msg) break;
      messages.push(msg);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const toolCalls = msg.tool_calls as any[] | undefined;
      if (!toolCalls || toolCalls.length === 0) {
        const reply = (msg.content ?? "").trim() || "OK";
        return { reply, actions };
      }

      for (const call of toolCalls) {
        const name = call.function?.name;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let args: any = {};
        try {
          args = JSON.parse(call.function?.arguments ?? "{}");
        } catch {
          /* ignore */
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { result, action } = await dispatchTool(name, args, (context as any).supabase);
        if (action) actions.push(action);
        messages.push({
          role: "tool",
          tool_call_id: call.id,
          name,
          content: JSON.stringify(result),
        });
      }
    }
    return { reply: "OK", actions };
  });
