import { NavLink } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';

function Sidebar() {
  const { usuario, logout } = useUsuario();

  return (
    <header className="topo-nav">
      <div className="topo-nav__marca">
        <strong>Academia</strong>
        <span>Portal do Aluno</span>
      </div>

      <nav className="topo-nav__links">
        <NavLink to="/dashboard" className="topo-nav__link">
          Painel
        </NavLink>
        <NavLink to="/disciplinas" className="topo-nav__link">
          Disciplinas
        </NavLink>
        <NavLink to="/tutor-ia" className="topo-nav__link">
          Tutor IA
        </NavLink>
        <NavLink to="/perfil" className="topo-nav__link">
          Perfil
        </NavLink>
      </nav>

      <div className="topo-nav__usuario">
        <span>{usuario.nomePreferencia}</span>
        <button onClick={logout} className="topo-nav__sair" type="button">
          Sair
        </button>
      </div>
    </header>
  );
}

export default Sidebar;
