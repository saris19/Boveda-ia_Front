import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import BrandMark from "../components/BrandMark";
import Icon from "../components/Icon";
import { Spinner } from "../components/ui";
import { useAuth } from "../context/AuthContext";

const STATUS_TEXT = {
  checking: "Verificando el servidor…",
  waking: "Despertando el servidor (puede tardar hasta 1 minuto)…",
  ok: "Servidor en línea",
  down: "No se pudo contactar el servidor",
};

// Free hosting sleeps after inactivity: ping the API on load so it is awake when the user signs in.
function useApiStatus() {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    let alive = true;
    const slow = setTimeout(() => alive && setStatus((s) => (s === "checking" ? "waking" : s)), 2500);
    api
      .health()
      .then(() => alive && setStatus("ok"))
      .catch(() => alive && setStatus("down"))
      .finally(() => clearTimeout(slow));
    return () => {
      alive = false;
      clearTimeout(slow);
    };
  }, []);
  return status;
}

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const status = useApiStatus();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={location.state?.from || "/panel"} replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (!username.trim() || !password) {
      setError("Escribe tu usuario y tu contraseña.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await login(username.trim(), password);
      navigate(location.state?.from || "/panel", { replace: true });
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <section className="login-hero" aria-labelledby="hero-title">
        <BrandMark className="login-dial" size={560} />
        <div className="brand">
          <BrandMark size={38} />
          <span className="brand-name">Bóveda IA</span>
        </div>
        <div>
          <div className="eyebrow">Archivo digital protegido</div>
          <h1 id="hero-title">Lo que guardas aquí, <em>solo lo abre quien debe.</em></h1>
          <p className="lead">
            Cada archivo se cifra con su propia llave. La inteligencia artificial lo clasifica, detecta datos
            sensibles y te permite buscar dentro de él sin exponer su contenido.
          </p>
          <div className="feature-list">
            <div><b>Cifrado</b><span>AES-256 con una llave por documento</span></div>
            <div><b>Búsqueda</b><span>Dentro de archivos que siguen cifrados</span></div>
            <div><b>Vigilancia</b><span>Roles, permisos y alertas con IA</span></div>
          </div>
        </div>
        <p className="footnote">Proyecto de grado · Ingeniería de Software</p>
      </section>

      <section className="login-panel">
        <form className="login-card" onSubmit={submit} noValidate>
          <div>
            <h2>Iniciar sesión</h2>
            <p className="muted" style={{ marginTop: 6 }}>Identifícate para abrir la bóveda.</p>
          </div>
          <label className="field">
            <span>Usuario</span>
            <input className="input" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} autoFocus />
          </label>
          <label className="field">
            <span>Contraseña</span>
            <input className="input" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && (
            <p className="form-error" role="alert"><Icon name="alert" size={16} /> {error}</p>
          )}
          <button className="btn btn-primary btn-lg btn-block" disabled={busy}>
            {busy ? <Spinner label={status === "ok" ? "Verificando…" : "Esperando al servidor…"} /> : <>Entrar <Icon name="arrowRight" size={16} /></>}
          </button>
          <div className="status-line" aria-live="polite">
            <span className={`dot ${status}`} /> {STATUS_TEXT[status]}
          </div>
        </form>
      </section>
    </div>
  );
}
