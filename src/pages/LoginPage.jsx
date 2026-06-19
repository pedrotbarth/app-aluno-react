import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { useUsuario } from '../context/UsuarioContext';
import { validarEmail, validarObrigatorio } from '../services/validacao';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const navigate = useNavigate();
  const { login } = useUsuario();

  function validarFormulario() {
    const novosErros = {
      email: validarEmail(email),
      senha: validarObrigatorio(senha, 'A senha é obrigatória.'),
    };
    setErros(novosErros);
    return !novosErros.email && !novosErros.senha;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    login({ email });
    navigate('/dashboard');
  }

  return (
    <AuthLayout>
      <h1>Bem-vindo de volta</h1>
      <p>Por favor, insira suas credenciais para acessar seu painel acadêmico</p>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Endereço de e-mail"
          id="email"
          name="email"
          type="text"
          placeholder="user@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          erro={erros.email}
        />

        <InputField
          label="Senha"
          id="senha"
          name="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          erro={erros.senha}
        >
          <Link to="/esqueci-senha">Esqueceu?</Link>
        </InputField>

        <Botao type="submit">Entrar</Botao>
      </form>

      <p className="registre-se">
        Não tem uma conta? <Link to="/registro">Registre-se agora.</Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
