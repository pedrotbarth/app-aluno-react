import { Navigate } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';

function RotaProtegida({ children }) {
  const { autenticado } = useUsuario();

  if (!autenticado) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RotaProtegida;
