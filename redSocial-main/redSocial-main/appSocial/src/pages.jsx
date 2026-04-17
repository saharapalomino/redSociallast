const { useState } = React;

function AuthCard({ title, subtitle, children }) {
  return (
    <div className="auth-wrap">
      <div className="auth-card w3-card-4 w3-round-xlarge w3-white">
        <div className="w3-container w3-red w3-round-xlarge w3-padding-16">
          <h2 className="w3-center">{title}</h2>
          <p className="w3-center w3-small w3-opacity">{subtitle}</p>
        </div>
        <div className="w3-container w3-padding-24">{children}</div>
      </div>
    </div>
  );
}

function LoginPage() {
  const { Link, useNavigate } = ReactRouterDOM;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = window.AppAuth.useAuth();
  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) return;
    auth.login();
    navigate("/");
  };

  return (
    <AuthCard title="Iniciar sesion" subtitle="Accede para entrar a RedSocial">
      <form onSubmit={onSubmit}>
        <label>Correo</label>
        <input
          className="w3-input w3-border w3-round w3-margin-bottom"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@email.com"
          required
        />

        <label>Contrasena</label>
        <input
          className="w3-input w3-border w3-round"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="********"
          required
        />

        <button className="w3-button w3-red w3-round w3-block w3-margin-top" type="submit">
          Entrar
        </button>
      </form>

      <p className="w3-center w3-margin-top">
        No tienes cuenta? <Link to="/registro">Registrate</Link>
      </p>
    </AuthCard>
  );
}

function RegisterPage() {
  const { Link, useNavigate } = ReactRouterDOM;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = window.AppAuth.useAuth();
  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    auth.login();
    navigate("/");
  };

  return (
    <AuthCard title="Crear cuenta" subtitle="Registrate para comenzar">
      <form onSubmit={onSubmit}>
        <label>Nombre</label>
        <input
          className="w3-input w3-border w3-round w3-margin-bottom"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label>Correo</label>
        <input
          className="w3-input w3-border w3-round w3-margin-bottom"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>Contrasena</label>
        <input
          className="w3-input w3-border w3-round"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button className="w3-button w3-red w3-round w3-block w3-margin-top" type="submit">
          Crear cuenta
        </button>
      </form>

      <p className="w3-center w3-margin-top">
        Ya tienes cuenta? <Link to="/login">Inicia sesion</Link>
      </p>
    </AuthCard>
  );
}

function ProtectedPage({ title, description }) {
  return (
    <div className="w3-container w3-content" style={{ maxWidth: "1000px", marginTop: "16px" }}>
      <div className="w3-card w3-round w3-white w3-padding-24">
        <h2 className="w3-text-red" style={{ marginTop: 0 }}>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function PerfilPage() {
  return (
    <ProtectedPage
      title="Perfil"
      description="Esta vista corresponde a la pagina de perfil del usuario."
    />
  );
}

function GruposPage() {
  return (
    <ProtectedPage
      title="Grupos"
      description="Aqui puedes administrar comunidades y grupos de la red social."
    />
  );
}

function ChatPage() {
  return (
    <ProtectedPage
      title="Chat"
      description="Esta seccion centraliza las conversaciones privadas en tiempo real."
    />
  );
}

function ConfiguracionPage() {
  return (
    <ProtectedPage
      title="Configuracion"
      description="Ajusta privacidad, notificaciones y preferencias de cuenta."
    />
  );
}

window.RoutePages = {
  LoginPage,
  RegisterPage,
  PerfilPage,
  GruposPage,
  ChatPage,
  ConfiguracionPage,
};
