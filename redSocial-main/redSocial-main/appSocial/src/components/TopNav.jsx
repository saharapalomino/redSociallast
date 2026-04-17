window.TopNav = function TopNav({ isMobileNavOpen, setIsMobileNavOpen }) {
  const { Link, NavLink } = ReactRouterDOM;
  const auth = window.AppAuth.useAuth();

  const linkClass = ({ isActive }) =>
    `w3-bar-item w3-button w3-mobile${isActive ? " w3-red" : ""}`;

  return (
    <>
      <div className="w3-bar w3-white w3-large">
        <button
          className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-light-grey"
          onClick={() => setIsMobileNavOpen((prev) => !prev)}
        >
          <i className="fa fa-bars"></i>
        </button>
        <Link to="/" className="w3-bar-item w3-button w3-red w3-mobile">
          <i className="fa fa-users w3-margin-right"></i>MiSocialSite
        </Link>
        <NavLink to="/" end className={linkClass} title="Inicio">
          Inicio
        </NavLink>
        <NavLink to="/grupos" className={linkClass} title="Grupos">
          Grupos
        </NavLink>
        <NavLink to="/chat" className={linkClass} title="Chat">
          Chat
        </NavLink>
        <button className="w3-bar-item w3-button w3-right w3-light-grey w3-mobile" onClick={auth.logout}>
          Cerrar sesion
        </button>
      </div>

      <div
        id="navDemo"
        className={`w3-bar-block w3-white w3-border-bottom w3-hide-large w3-hide-medium w3-large ${
          isMobileNavOpen ? "w3-show" : "w3-hide"
        }`}
      >
        <NavLink to="/perfil" className="w3-bar-item w3-button w3-padding-large">
          Perfil
        </NavLink>
        <NavLink to="/grupos" className="w3-bar-item w3-button w3-padding-large">
          Grupos
        </NavLink>
        <NavLink to="/chat" className="w3-bar-item w3-button w3-padding-large">
          Mensajes
        </NavLink>
        <NavLink to="/configuracion" className="w3-bar-item w3-button w3-padding-large">
          Configuracion
        </NavLink>
      </div>

      <header className="hero w3-content" style={{ maxWidth: "1532px" }}>
        <div className="composer-card">
          <div className="w3-container w3-red">
            <h3>
              <i className="fa fa-pencil w3-margin-right"></i>Crea una publicacion
            </h3>
          </div>
          <div className="w3-container w3-white w3-padding-16">
            <p className="w3-opacity">Comparte una novedad con tu comunidad</p>
          </div>
        </div>
      </header>
    </>
  );
};
