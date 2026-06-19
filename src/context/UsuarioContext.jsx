import { createContext, useContext, useState } from 'react';

const UsuarioContext = createContext(null);

const USUARIO_PADRAO = {
  nomeCompleto: 'João Silva',
  nomePreferencia: 'João',
  email: 'joao.silva@satc.edu.br',
  cpf: '***.***.***-89',
  telefone: '',
  curso: 'Engenharia de Software',
  periodo: '3º Ano',
};

export function UsuarioProvider({ children }) {
  const [usuario, setUsuario] = useState(USUARIO_PADRAO);
  const [autenticado, setAutenticado] = useState(false);

  function login(dadosLogin) {
    setUsuario((anterior) => ({ ...anterior, email: dadosLogin.email || anterior.email }));
    setAutenticado(true);
  }

  function logout() {
    setAutenticado(false);
  }

  function atualizarUsuario(novosDados) {
    setUsuario((anterior) => ({ ...anterior, ...novosDados }));
  }

  const valor = {
    usuario,
    autenticado,
    login,
    logout,
    atualizarUsuario,
  };

  return <UsuarioContext.Provider value={valor}>{children}</UsuarioContext.Provider>;
}

export function useUsuario() {
  const contexto = useContext(UsuarioContext);
  if (contexto === null) {
    throw new Error('useUsuario deve ser usado dentro de um UsuarioProvider.');
  }
  return contexto;
}
