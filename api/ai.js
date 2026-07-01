export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "method error" });
    }

    const body = req.body;

    const callAI = async (messages) => {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
        }),
      });

      return r.json();
    };

    const textLog = (body.messages || [])
      .map((m) => `${m.role === "user" ? "本人" : "AI"}：${m.content}`)
      .join("\n");

    const careText = `
食事：${body.karute?.meal || ""}
服薬：${body.karute?.medicine || ""}
排泄：${body.karute?.toilet || ""}
気分：${body.karute?.mood || ""}
メモ：${body.karute?.memo || ""}
`;

    // ===== 本人チャット =====
    if (body.type === "chat") {
      const messages = [
        {
          role: "system",
          content: `
あなたは高齢者向けの会話AIです。

役割：
・安心感を与える
・否定しない
・寂しさを和らげる
・雑談相手になる

禁止：
・説教
・強い指示
・不安を煽る表現
・医療判断

以下の生活記録も考慮してください。

【生活記録】
${careText}
`,
        },

        ...(body.messages || []),
      ];

      const data = await callAI(messages);

      const text =
        data.choices?.[0]?.message?.content || "返答エラー";

      return res.json({ reply: text });
    }

    // ===== 家族向け要約 =====
    if (body.type === "summary") {
      const messages = [
        {
          role: "system",
          content: `
あなたは介護サポートAIです。

以下の会話や記録から、
家族向けに「今日の様子」をやさしくまとめてください。

重要：
・診断しない
・断定しない
・安心感を壊さない
・小さな変化を伝える

【生活記録】
${careText}

【会話】
${textLog}
`,
        },
      ];

      const data = await callAI(messages);

      const text =
        data.choices?.[0]?.message?.content || "要約エラー";

      return res.json({ summary: text });
    }

    return res.json({ reply: "type不明" });

  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "server error" });
  }
}