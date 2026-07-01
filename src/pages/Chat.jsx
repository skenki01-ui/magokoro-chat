import { useMemo, useState } from "react";

export default function Chat({ setPage, karute, mode, type }) {
  const fixedQuestion = {
    title: "😊 今日の気分は？",
    options: ["😊 元気", "😐 ふつう", "😔 しんどい"],
  };

  const randomQuestions = [
    {
      title: "🍚 ご飯どうでした？",
      options: ["◎ よく食べた", "△ 少しだけ", "✖️ あまり食べてない"],
    },
    {
      title: "😴 よく眠れましたか？",
      options: ["◎ 眠れた", "△ 普通", "✖️ あまり眠れない"],
    },
    {
      title: "🚶 今日の体調は？",
      options: ["◎ 元気", "△ 少し疲れた", "✖️ しんどい"],
    },
    {
      title: "💊 お薬飲めましたか？",
      options: ["◎ 飲めた", "△ 少し忘れた", "✖️ 飲めてない"],
    },
  ];

  const dailyQuestion = useMemo(() => {
    const index = Math.floor(Math.random() * randomQuestions.length);
    return randomQuestions[index];
  }, []);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "こんにちは。今日はどうでしたか？",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [fixedAnswered, setFixedAnswered] = useState(false);
  const [dailyAnswered, setDailyAnswered] = useState(false);

  const sendMessage = async (customText = null) => {
    const text = customText || input.trim();

    if (!text || loading) return;

    const newMessages = [
      ...messages,
      { role: "user", text },
    ];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "chat",
          mode: mode || "consult",
          category: type || "care",
          messages: newMessages,
          karute: karute || {},
        }),
      });

      const data = await res.json();

      const reply =
        data.reply ||
        data.output_text ||
        data.output?.[0]?.content?.[0]?.text ||
        "返答なし";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "通信エラー",
        },
      ]);
    }

    setLoading(false);
  };

  const handleFixedAnswer = async (text) => {
    setFixedAnswered(true);
    await sendMessage(text);
  };

  const handleDailyAnswer = async (text) => {
    setDailyAnswered(true);
    await sendMessage(text);
  };

  const handleEnd = async () => {
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "summary",
          mode: mode || "consult",
          category: type || "care",
          messages,
          karute,
        }),
      });

      const data = await res.json();

      const summary =
        data.summary ||
        data.output_text ||
        data.output?.[0]?.content?.[0]?.text ||
        "まとめ失敗";

      const record = {
        date: new Date().toLocaleString(),
        summary,
        trouble: karute?.trouble || "",
      };

      const old = JSON.parse(localStorage.getItem("karuteList") || "[]");

      const updated = [record, ...old].slice(0, 10);

      localStorage.setItem(
        "karuteList",
        JSON.stringify(updated)
      );
    } catch (e) {
      console.log(e);
    }

    setPage("home");
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        {!fixedAnswered && (
          <div style={styles.questionCard}>
            <div style={styles.questionTitle}>
              {fixedQuestion.title}
            </div>

            <div style={styles.buttonRow}>
              {fixedQuestion.options.map((o) => (
                <button
                  key={o}
                  style={styles.answerButton}
                  onClick={() => handleFixedAnswer(o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}

        {fixedAnswered && !dailyAnswered && (
          <div style={styles.questionCard}>
            <div style={styles.questionTitle}>
              {dailyQuestion.title}
            </div>

            <div style={styles.buttonRow}>
              {dailyQuestion.options.map((o) => (
                <button
                  key={o}
                  style={styles.answerButton}
                  onClick={() => handleDailyAnswer(o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign:
                m.role === "user" ? "right" : "left",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                background:
                  m.role === "user"
                    ? "#4a90e2"
                    : "#eeeeee",
                color:
                  m.role === "user"
                    ? "#ffffff"
                    : "#222222",
                padding: 12,
                borderRadius: 14,
                display: "inline-block",
                maxWidth: "75%",
                lineHeight: 1.6,
              }}
            >
              {m.text}
            </span>
          </div>
        ))}

        {loading && (
          <div style={{ fontSize: 12 }}>
            AI応答中...
          </div>
        )}
      </div>

      <div style={styles.endWrap}>
        <button
          onClick={handleEnd}
          style={styles.endBtn}
        >
          終了
        </button>
      </div>

      <div style={styles.inputArea}>
        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          style={styles.input}
          placeholder="自由に話してください"
          onKeyDown={(e) =>
            e.key === "Enter" && sendMessage()
          }
        />

        <button
          style={styles.sendButton}
          onClick={() => sendMessage()}
        >
          送信
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f7f8fb",
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: 16,
  },

  questionCard: {
    background: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  questionTitle: {
    fontSize: 18,
    marginBottom: 14,
    color: "#333333",
    fontWeight: "bold",
  },

  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
  },

  answerButton: {
    border: "none",
    borderRadius: 30,
    padding: "10px 16px",
    background: "#e8f0ff",
    color: "#2d5bd1",
    cursor: "pointer",
    fontSize: 15,
  },

  inputArea: {
    display: "flex",
    padding: 10,
    background: "#ffffff",
    borderTop: "1px solid #dddddd",
  },

  input: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    border: "1px solid #cccccc",
    marginRight: 8,
  },

  sendButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: 10,
    background: "#4a90e2",
    color: "#ffffff",
    cursor: "pointer",
  },

  endWrap: {
    display: "flex",
    justifyContent: "center",
    padding: 6,
    background: "#ffffff",
  },

  endBtn: {
    padding: "8px 20px",
    borderRadius: 20,
    border: "none",
    background: "#444444",
    color: "#ffffff",
    cursor: "pointer",
  },
};