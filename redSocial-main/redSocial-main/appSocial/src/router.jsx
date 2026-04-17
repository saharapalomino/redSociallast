const { useState } = React;
const { HashRouter, Navigate, Outlet, Route, Routes } = ReactRouterDOM;

function ProtectedRoute() {
  const auth = window.AppAuth.useAuth();
  return auth.isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function PublicOnlyRoute() {
  const auth = window.AppAuth.useAuth();
  return auth.isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

function ProtectedLayout({ children }) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <>
      <TopNav isMobileNavOpen={isMobileNavOpen} setIsMobileNavOpen={setIsMobileNavOpen} />
      {children}
      <AppFooter />
    </>
  );
}

function AppRouter() {
  const {
    LoginPage,
    RegisterPage,
    PerfilPage,
    GruposPage,
    ChatPage,
    ConfiguracionPage,
  } = window.RoutePages;

  return (
    <window.AppAuth.AuthProvider>
      <HashRouter>
        <Routes>
          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/registro" element={<RegisterPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<App />} />
            <Route
              path="/perfil"
              element={
                <ProtectedLayout>
                  <PerfilPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/grupos"
              element={
                <ProtectedLayout>
                  <GruposPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedLayout>
                  <ChatPage />
                </ProtectedLayout>
              }
            />
            <Route
              path="/configuracion"
              element={
                <ProtectedLayout>
                  <ConfiguracionPage />
                </ProtectedLayout>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </window.AppAuth.AuthProvider>
  );
}

window.AppRouter = AppRouter;
