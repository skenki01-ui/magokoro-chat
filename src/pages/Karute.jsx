import { useState } from "react";

export default function Karute({ setPage, userName, setCareLog }) {
  const [meal, setMeal] = useState("");
  const [medicine, setMedicine] = useState("");
  const [toilet, setToilet] = useState("");
  const [mood, setMood] = useState("");
  const [memo, setMemo] = useState("");

  const save = () => {
    const log = {
      name: userName,
      meal,
      medicine,
      toilet,
      mood,
      memo,
      date: new Date().toLocaleString(),
    };

    setCareLog(log);

    const old = JSON.parse(localStorage.getItem("magokoroLogs") || "[]");
    localStorage.setItem("magokoroLogs", JSON.stringify([log, ...old].slice(0, 20)));

    setPage("result");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>生活記録</h2>
        <p>{userName || "利用者"} さんの記録</p>

        <Section title="食事">
          {["完食", "半分", "少量", "未確認"].map((v) => (
            <Choice key={v} label={v} selected={meal === v} onClick={() => setMeal(v)} />
          ))}
        </Section>

        <Section title="服薬">
          {["済", "未", "不要", "未確認"].map((v) => (
            <Choice key={v} label={v} selected={medicine === v} onClick={() => setMedicine(v)} />
          ))}
        </Section>

        <Section title="排泄">
          {["あり", "なし", "未確認"].map((v) => (
            <Choice key={v} label={v} selected={toilet === v} onClick={() => setToilet(v)} />
          ))}
        </Section>

        <Section title="気分">
          {["🙂 元気", "😐 普通", "😔 しんどい"].map((v) => (
            <Choice key={v} label={v} selected={mood === v} onClick={() => setMood(v)} />
          ))}
        </Section>

        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="気になることがあれば入力"
          style={styles.textarea}
        />

        <button style={styles.saveButton} onClick={save}>
          記録して家族向け要約へ
        </button>

        <button style={styles.backButton} onClick={() => setPage("home")}>
          戻る
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginTop: 18 }}>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      <div style={styles.choiceWrap}>{children}</div>
    </div>
  );
}

function Choice({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.choice,
        background: selected ? "#4a90e2" : "#f2f2f2",
        color: selected ? "#fff" : "#222",
      }}
    >
      {label}
    </button>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f5f7fa",
    padding: 20,
    boxSizing: "border-box",
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 14,
    maxWidth: 420,
    margin: "0 auto",
  },
  choiceWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  choice: {
    padding: "10px 12px",
    border: "none",
    borderRadius: 8,
  },
  textarea: {
    width: "100%",
    height: 90,
    marginTop: 18,
    padding: 10,
    boxSizing: "border-box",
    borderRadius: 8,
    border: "1px solid #ccc",
  },
  saveButton: {
    width: "100%",
    padding: 12,
    marginTop: 14,
    background: "#4a90e2",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
  backButton: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#aaa",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
};