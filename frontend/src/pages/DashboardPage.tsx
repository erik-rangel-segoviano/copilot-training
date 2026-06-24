import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { getHealth } from "../api/client";
import { logout } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

type ToastType = "success" | "error" | "info";

interface ToastState {
  message: string;
  type: ToastType;
}

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setToast(null);
    }, 5000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [toast]);

  if (!auth.isAuthenticated || !auth.user) {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleBackendCheck = async () => {
    setToast({ message: "Comprobando conexion con el servidor...", type: "info" });

    try {
      await getHealth();
      setToast({
        message: "Conexion establecida. El servicio esta funcionando correctamente.",
        type: "success",
      });
    } catch (error) {
      void error;
      setToast({
        message: "No pudimos conectar con el servidor. Intenta nuevamente en unos segundos.",
        type: "error",
      });
    }
  };

  return (
    <main className="page">
      <section className="hero-band dashboard-hero">
        <div className="hero-shell dashboard-shell">
          <div className="hero-copy">
            <p className="kicker">Session Active</p>
            <h1>Dashboard</h1>
            <p className="hero-description">Your account is authenticated and ready.</p>
            <button type="button" onClick={handleLogout} className="button button-primary">
              Logout
            </button>
          </div>

          <section className="auth-panel dashboard-panel" aria-label="User details">
            <h2>Account details</h2>
            <p className="muted">Current authentication context</p>

            <div className="user-info">
              <p>
                <strong>User:</strong> {auth.user}
              </p>
              <p>
                <strong>Token type:</strong> bearer
              </p>
            </div>
          </section>
        </div>
      </section>

      <button
        type="button"
        onClick={handleBackendCheck}
        className="health-fab"
        aria-label="Check health"
        data-tooltip="Check health"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M7 3.5h2v4h2v-4h2v4.4a4.6 4.6 0 0 1-3.6 4.48V17h-2v-4.62A4.6 4.6 0 0 1 4 7.9V3.5h2v4h1v-4Zm9.8 12.2L18 17l-4 4-2.2-2.2 1.2-1.2 1 1 2.8-2.8Z" />
        </svg>
      </button>

      {toast ? (
        <div
          className={`toast toast-${toast.type}`}
          role={toast.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {toast.message}
        </div>
      ) : null}
    </main>
  );
}
