import { useState } from "react";

export default function Home({ setPage, setRole, setUserName }) {
  const [name, setName] = useState("");

  const start = (role) => {
    const userName = name.trim() || "利用者";

    setUserName(userName);
    setRole(role);

    if (role === "本人") setPage("chat");
    if (role === "職員") setPage("karute");
    if (role === "家族") setPage("result");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.badge}>施設向けデモ</div>

        <h1 style={styles.title}>まごころサポート</h1>

        <p style={styles.lead}>
          やさしく様子を残し、家族に伝えるサポートです。
        </p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="利用者名を入力"
          style={styles.input}
        />

        <button style={styles.primaryButton} onClick={() => start("本人")}>
          <span style={styles.buttonTitle}>本人として話す</span>
          <span style={styles.buttonText}>気分ボタンとチャットで話せます</span>
        </button>

        <button style={styles.button} onClick={() => start("職員")}>
          <span style={styles.buttonTitle}>職員として記録する</span>
          <span style={styles.buttonText}>食事・服薬・気分を短く残せます</span>
        </button>

        <button style={styles.button} onClick={() => start("家族")}>
          <span style={styles.buttonTitle}>家族として見る</span>
          <span style={styles.buttonText}>今日の様子をやさしく確認できます</span>
        </button>

        <p style={styles.note}>
          ※ 医療判断ではなく、日々の様子を共有するためのサポートです。
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7f3",
    padding: 20,
    boxSizing: "border-box",
  },
  card: {
    width: "100%",
    maxWidth: 380,
    background: "#ffffff",
    borderRadius: 18,
    padding: 24,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  badge: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: 999,
    background: "#e8f3e7",
    color: "#4d7c4a",
    fontSize: 13,
    marginBottom: 12,
  },
  title: {
    margin: "0 0 10px",
    fontSize: 28,
    color: "#263326",
  },
  lead: {
    margin: "0 0 18px",
    color: "#5f6f5f",
    lineHeight: 1.7,
    fontSize: 15,
  },
  input: {
    width: "100%",
    padding: 13,
    marginBottom: 14,
    borderRadius: 10,
    border: "1px solid #ccd6cc",
    fontSize: 16,
    boxSizing: "border-box",
  },
  primaryButton: {
    width: "100%",
    padding: 14,
    marginTop: 10,
    background: "#5b9c62",
    color: "#ffffff",
    border: "none",
    borderRadius: 12,
    textAlign: "left",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: 14,
    marginTop: 10,
    background: "#f5f7f5",
    color: "#263326",
    border: "1px solid #d9e2d8",
    borderRadius: 12,
    textAlign: "left",
    cursor: "pointer",
  },
  buttonTitle: {
    display: "block",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  buttonText: {
    display: "block",
    fontSize: 13,
    opacity: 0.85,
    lineHeight: 1.5,
  },
  note: {
    marginTop: 16,
    color: "#8a958a",
    fontSize: 12,
    lineHeight: 1.6,
  },
};