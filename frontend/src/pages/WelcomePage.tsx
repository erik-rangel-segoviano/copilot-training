import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, clearAuthError } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function WelcomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (auth.error) {
      dispatch(clearAuthError());
    }

    const action = await dispatch(login({ username, password }));
    if (login.fulfilled.match(action)) {
      navigate("/dashboard");
    }
  };

  return (
    <main className="page">
      <section className="hero-band">
        <div className="hero-shell">
          <div className="hero-copy">
            <p className="kicker">Fintech Canvas</p>
            <h1>Banking and Beyond</h1>
            <p className="hero-description">
              Validate backend connectivity and sign in from a Revolut-inspired surface with a
              high-contrast dark hero and pill-shaped actions.
            </p>
          </div>

          <section className="auth-panel" aria-label="Login panel">
            <h2>Welcome back</h2>
            <p className="muted">Use your training account credentials to continue.</p>

            <form onSubmit={handleSubmit} className="form">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button
                type="submit"
                className="button button-dark"
                disabled={auth.status === "loading"}
              >
                {auth.status === "loading" ? "Signing in..." : "Login"}
              </button>
            </form>

            {auth.error ? <p className="status error">{auth.error}</p> : null}
          </section>
        </div>
      </section>

      <section className="catalog-band" aria-label="Highlights">
        <div className="catalog-shell">
          <article className="feature-card">
            <h3>Dark and Light Rhythm</h3>
            <p>Full-bleed dark storytelling band paired with a white catalogue section.</p>
          </article>
          <article className="feature-card">
            <h3>Pill Components</h3>
            <p>Buttons and chips follow rounded full pills, with 48px minimum touch targets.</p>
          </article>
          <article className="feature-card feature-card-accent">
            <h3>Featured Accent</h3>
            <p>Cobalt accent is intentionally scarce and reserved for highlights.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
