import NotificationContainer from "./features/notification/NotificationContainer";
import { useAppDispatch } from "./store/hooks";
import { addNotification } from "./features/notification/notificationSlice";
import type { NotificationType } from "./features/notification/notificationSlice";

//button
const btnPro = (): React.CSSProperties => ({
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  background: "#f8fafc",
  color: "#0f172a",
  fontWeight: 500,
  cursor: "pointer",
  transition: "all 0.2s ease",
});

export default function AppContent() {
  const dispatch = useAppDispatch();

  const showNotification = (type: NotificationType) => {
    dispatch(
      addNotification({
        type,
        message: `This is a ${type} notification`,
        duration: 3000,
      })
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      {/* Main Card */}
      <div
        style={{
          width: "420px",
          background: "#ffffff",
          borderRadius: "16px",
          padding: "28px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
          border: "1px solid #e2e8f0",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: 600,
              color: "#0f172a",
            }}
          >
            Notifications
          </h2>

          <p
            style={{
              margin: "6px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            Trigger different types of system alerts
          </p>
        </div>

        {/* Buttons */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
          }}
        >
          <button
            onClick={() => showNotification("success")}
            style={btnPro()}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#22c55e";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f8fafc";
              e.currentTarget.style.color = "#0f172a";
            }}
          >
            Success
          </button>

          <button
            onClick={() => showNotification("error")}
            style={btnPro()}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ef4444";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f8fafc";
              e.currentTarget.style.color = "#0f172a";
            }}
          >
            Error
          </button>

          <button
            onClick={() => showNotification("info")}
            style={btnPro()}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#3b82f6";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f8fafc";
              e.currentTarget.style.color = "#0f172a";
            }}
          >
            Info
          </button>

          <button
            onClick={() => showNotification("warning")}
            style={btnPro()}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f59e0b";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f8fafc";
              e.currentTarget.style.color = "#0f172a";
            }}
          >
            Warning
          </button>
        </div>
      </div>

      {/* Notifications */}
      <NotificationContainer />
    </div>
  );
}