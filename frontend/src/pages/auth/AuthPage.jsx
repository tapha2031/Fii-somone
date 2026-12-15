import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/authContextValue";
import "./AuthPage.css";

function AuthPage({ initialMode = "login" }) {
  const mode = initialMode;
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { isAuthenticated, login, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get("redirect");
  const redirectTarget =
    redirectParam && redirectParam.startsWith("/") ? redirectParam : "/places";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (mode === "register") {
        await register(formData);
      } else {
        await login({ email: formData.email, password: formData.password });
      }
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Une erreur est survenue. Vérifiez vos informations."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isRegister = mode === "register";
  const redirectQuery = redirectParam
    ? `?redirect=${encodeURIComponent(redirectTarget)}`
    : "";

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="auth-eyebrow">Espace Visiteur · FiiSomone</p>
        <h1>{isRegister ? "Créer un compte" : "Se connecter"}</h1>
        <p className="auth-subtitle">
          {isRegister
            ? "Rejoignez la communauté pour noter et partager vos coups de cœur à Somone."
            : "Connectez-vous pour noter les lieux que vous avez visités à Somone."}
        </p>

        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <label className="auth-field">
              <span>Nom complet</span>
              <input
                type="text"
                name="name"
                placeholder="Ex: Awa Ndiaye"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
          )}

          <label className="auth-field">
            <span>Adresse e-mail</span>
            <input
              type="email"
              name="email"
              placeholder="vous@exemple.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label className="auth-field">
            <span>Mot de passe</span>
            <input
              type="password"
              name="password"
              placeholder={isRegister ? "Minimum 6 caractères" : "Votre mot de passe"}
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </label>

          <button type="submit" className="auth-submit" disabled={submitting}>
            {submitting
              ? "Chargement..."
              : isRegister
              ? "Créer mon compte"
              : "Connexion"}
          </button>
        </form>

        <div className="auth-switch">
          {isRegister ? (
            <p>
              Déjà inscrit ?{" "}
              <Link to={`/login${redirectQuery}`}>Se connecter</Link>
            </p>
          ) : (
            <p>
              Pas encore de compte ?{" "}
              <Link to={`/register${redirectQuery}`}>Créer un compte</Link>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default AuthPage;
