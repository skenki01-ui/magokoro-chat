export default function Result({ setPage, userName, careLog, messages }) {
  const logs = JSON.parse(localStorage.getItem("magokoroLogs") || "[]");

  const latest = careLog && Object.keys(careLog).length > 0 ? careLog : logs[0];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>家族向けサマリー</h2>

        <p style={styles.name}>{userName || latest?.name || "利用者"} さんの様子</p>

        {!latest ? (
          <p>まだ記録がありません。</p>
        ) : (
          <>
            <div style={styles.box}>
              <h3>今日の生活記録</h3>
              <p>食事：{latest.meal || "-"}</p>
              <p>服薬：{latest.medicine || "-"}</p>
              <p>排泄：{latest.toilet || "-"}</p>
              <p>気分：{latest.mood || "-"}</p>
              <p>メモ：{latest.memo || "-"}</p>
            </div>

            <div style={styles.box}>
              <h3>気づき</h3>
              <p>{makeSummary(latest, messages)}</p>
            </div>
          </>
        )}

        <button style={styles.button} onClick={() => setPage("chat")}>
          本人と話す
        </button>

        <button style={styles.button2} onClick={() => setPage("karute")}>
          職員記録を追加
        </button>

        <button style={styles.backButton} onClick={() => setPage("home")}>
          受付に戻る
        </button>
      </div>
    </div>
  );
}

function makeSummary(log, messages) {
  const moodText = log?.mood ? `気分は「${log.mood}」です。` : "";
  const mealText = log?.meal ? `食事は「${log.meal}」でした。` : "";
  const memoText = log?.memo ? `職員メモとして「${log.memo}」があります。` : "";

  if (!log) return "まだ十分な情報がありません。";

  return `${moodText}${mealText}${memoText} 大きな判断はせず、今日の様子として家族に共有する内容です。`;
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
  name: {
    color: "#555",
    marginBottom: 16,
  },
  box: {
    background: "#f7f9fc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#4a90e2",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },
  button2: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#5cb85c",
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