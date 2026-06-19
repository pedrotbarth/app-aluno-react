import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UsuarioProvider } from './context/UsuarioContext';
import { DisciplinasProvider } from './context/DisciplinasContext';
import RotaProtegida from './components/RotaProtegida';

import LoginPage from './pages/LoginPage';
import EsqueciSenhaPage from './pages/EsqueciSenhaPage';
import NovaSenhaPage from './pages/NovaSenhaPage';
import RegistroPage from './pages/RegistroPage';
import RegistroDadosPage from './pages/RegistroDadosPage';

import DashboardPage from './pages/DashboardPage';
import DisciplinasPage from './pages/DisciplinasPage';
import PerfilPage from './pages/PerfilPage';
import TutorIAPage from './pages/TutorIAPage';

function App() {
  return (
    <UsuarioProvider>
      <DisciplinasProvider>
        <BrowserRouter>
          <Routes>
            {/* Fluxo de autenticação */}
            <Route path="/" element={<LoginPage />} />
            <Route path="/esqueci-senha" element={<EsqueciSenhaPage />} />
            <Route path="/nova-senha" element={<NovaSenhaPage />} />
            <Route path="/registro" element={<RegistroPage />} />
            <Route path="/registro/dados" element={<RegistroDadosPage />} />

            {/* Telas internas, protegidas por autenticação */}
            <Route
              path="/dashboard"
              element={
                <RotaProtegida>
                  <DashboardPage />
                </RotaProtegida>
              }
            />
            <Route
              path="/disciplinas"
              element={
                <RotaProtegida>
                  <DisciplinasPage />
                </RotaProtegida>
              }
            />
            <Route
              path="/perfil"
              element={
                <RotaProtegida>
                  <PerfilPage />
                </RotaProtegida>
              }
            />
            <Route
              path="/tutor-ia"
              element={
                <RotaProtegida>
                  <TutorIAPage />
                </RotaProtegida>
              }
            />
          </Routes>
        </BrowserRouter>
      </DisciplinasProvider>
    </UsuarioProvider>
  );
}

export default App;
