import { useState } from 'react';
import { useUsuario } from '../context/UsuarioContext';
import { iniciais } from '../services/texto';
import Card from '../components/Card';
import AppLayout from '../components/AppLayout';

const ABAS = ['Dados Pessoais', 'Configurações', 'Segurança'];

function PerfilPage() {
  const { usuario } = useUsuario();
  const [abaAtiva, setAbaAtiva] = useState(ABAS[0]);

  return (
    <AppLayout>
      <div className="perfil-cabecalho">
        <div className="perfil-avatar">{iniciais(usuario.nomeCompleto)}</div>
        <div>
          <h1>{usuario.nomeCompleto}</h1>
          <p className="texto-apoio">
            {usuario.curso} • {usuario.periodo}
          </p>
        </div>
      </div>

      <nav className="perfil-abas">
        {ABAS.map((aba) => (
          <button
            key={aba}
            type="button"
            className={aba === abaAtiva ? 'perfil-aba perfil-aba--ativa' : 'perfil-aba'}
            onClick={() => setAbaAtiva(aba)}
          >
            {aba}
          </button>
        ))}
      </nav>

      {abaAtiva === 'Dados Pessoais' && (
        <Card className="perfil-tabela">
          <div className="perfil-linha">
            <span>Nome Completo</span>
            <span>{usuario.nomeCompleto}</span>
          </div>
          <div className="perfil-linha">
            <span>Nome de Preferência</span>
            <span>{usuario.nomePreferencia}</span>
          </div>
          <div className="perfil-linha">
            <span>Endereço de E-mail</span>
            <span>{usuario.email}</span>
          </div>
          <div className="perfil-linha">
            <span>Matrícula / CPF</span>
            <span>{usuario.cpf}</span>
          </div>
          <div className="perfil-linha">
            <span>Número de Telefone</span>
            <span className={!usuario.telefone ? 'texto-apoio' : ''}>
              {usuario.telefone || 'Não fornecido'}
            </span>
          </div>
        </Card>
      )}

      {abaAtiva === 'Configurações' && (
        <Card>
          <p className="texto-apoio">Em breve: preferências de notificação e tema.</p>
        </Card>
      )}

      {abaAtiva === 'Segurança' && (
        <Card>
          <p className="texto-apoio">Em breve: alteração de senha e autenticação em dois fatores.</p>
        </Card>
      )}
    </AppLayout>
  );
}

export default PerfilPage;
