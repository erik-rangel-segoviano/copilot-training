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

interface Certification {
  code: string;
  name: string;
  level: "Fundamentals" | "Associate" | "Expert" | "Specialty";
  description: string;
  url: string;
  updatedYear: number;
}

const MS_CERTIFICATIONS_2026: Certification[] = [
  {
    code: "AZ-900",
    name: "Azure Fundamentals",
    level: "Fundamentals",
    description:
      "Validate foundational knowledge of cloud concepts, core Azure services, and Azure management and governance features. Updated January 2026.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-fundamentals/",
    updatedYear: 2026,
  },
  {
    code: "AI-900",
    name: "Azure AI Fundamentals",
    level: "Fundamentals",
    description:
      "Demonstrate knowledge of machine learning, AI concepts, and Microsoft Azure AI services. Updated April 2026 with new AI-901 exam option.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-ai-fundamentals/",
    updatedYear: 2026,
  },
  {
    code: "SC-900",
    name: "Security, Compliance, and Identity Fundamentals",
    level: "Fundamentals",
    description:
      "Prove foundational knowledge of security, compliance, and identity concepts across Microsoft cloud-based solutions.",
    url: "https://learn.microsoft.com/credentials/certifications/security-compliance-and-identity-fundamentals/",
    updatedYear: 2026,
  },
  {
    code: "DP-900",
    name: "Azure Data Fundamentals",
    level: "Fundamentals",
    description:
      "Demonstrate foundational knowledge of core data concepts and how to implement them using Microsoft Azure data services.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-data-fundamentals/",
    updatedYear: 2026,
  },
  {
    code: "AZ-104",
    name: "Azure Administrator Associate",
    level: "Associate",
    description:
      "Validate skills to configure, manage, secure, and administer key Azure functions including virtual networks, storage, compute, and identity. Updated April 2026.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-administrator/",
    updatedYear: 2026,
  },
  {
    code: "AZ-204",
    name: "Azure Developer Associate",
    level: "Associate",
    description:
      "Prove ability to design, build, test, and maintain cloud applications and services on Microsoft Azure.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-developer/",
    updatedYear: 2026,
  },
  {
    code: "AI-102",
    name: "Azure AI Engineer Associate",
    level: "Associate",
    description:
      "Demonstrate expertise in building, managing, and deploying AI solutions using Azure AI services including NLP, computer vision, and conversational AI.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-ai-engineer/",
    updatedYear: 2026,
  },
  {
    code: "AZ-305",
    name: "Azure Solutions Architect Expert",
    level: "Expert",
    description:
      "Validate advanced skills in designing cloud and hybrid solutions on Azure, covering infrastructure, apps, and data across compute, network, storage, and security.",
    url: "https://learn.microsoft.com/credentials/certifications/azure-solutions-architect/",
    updatedYear: 2026,
  },
];

const LEVEL_CLASS: Record<Certification["level"], string> = {
  Fundamentals: "cert-card-fundamentals",
  Associate: "cert-card-associate",
  Expert: "cert-card-expert",
  Specialty: "cert-card-specialty",
};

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

      <section className="catalog-band" aria-label="Microsoft Certifications 2026">
        <div className="catalog-shell cert-catalog-shell">
          <div className="cert-section-header">
            <h2 className="cert-section-title">Microsoft Certifications 2026</h2>
            <p className="cert-section-subtitle">
              Explore the latest Microsoft certifications to advance your cloud and AI career.
            </p>
          </div>
          <div className="cert-grid">
            {MS_CERTIFICATIONS_2026.map((cert) => (
              <a
                key={cert.code}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`cert-card ${LEVEL_CLASS[cert.level]}`}
                aria-label={`${cert.name} – ${cert.level}`}
              >
                <span className="cert-badge">{cert.level}</span>
                <p className="cert-code">{cert.code}</p>
                <h3 className="cert-name">{cert.name}</h3>
                <p className="cert-description">{cert.description}</p>
                <span className="cert-link-hint">View certification →</span>
              </a>
            ))}
          </div>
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
