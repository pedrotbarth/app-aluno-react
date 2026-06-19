import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { validarEmail, validarObrigatorio, validarSenha } from '../services/validacao';

function RegistroDadosPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const cpfDoPassoAnterior = location.state?.cpf || '';

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});

  function validarFormulario() {
    const novosErros = {
      nome: validarObrigatorio(nome, 'O nome é obrigatório.'),
      telefone: validarObrigatorio(telefone, 'O telefone é obrigatório.'),
      email: validarEmail(email),
      senha: validarSenha(senha),
    };
    setErros(novosErros);
    return Object.values(novosErros).every((mensagem) => !mensagem);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    navigate('/');
  }

  return (
    <AuthLayout>
      <span className="auth-passo">Passo 2 de 2</span>
      <h1>Cadastre-se</h1>
      <p>Por favor insira seus dados para finalizar e prosseguir.</p>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Nome"
          id="nome"
          name="nome"
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          erro={erros.nome}
        />

        <InputField
          label="Telefone"
          id="telefone"
          name="telefone"
          type="tel"
          placeholder="(99) 99999-9999"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          erro={erros.telefone}
        />

        <InputField
          label="E-mail"
          id="email"
          name="email"
          type="email"
          placeholder="seuemail@exemplo.com"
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
        />

        <Botao type="submit">Cadastrar</Botao>
      </form>
    </AuthLayout>
  );
}

export default RegistroDadosPage;
