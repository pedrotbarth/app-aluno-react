import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { validarSenha } from '../services/validacao';

function NovaSenhaPage() {
  const [senha, setSenha] = useState('');
  const [repitaSenha, setRepitaSenha] = useState('');
  const [erros, setErros] = useState({});
  const navigate = useNavigate();

  function validarFormulario() {
    const novosErros = {
      senha: validarSenha(senha),
      repitaSenha: senha !== repitaSenha ? 'As senhas não coincidem.' : '',
    };
    setErros(novosErros);
    return !novosErros.senha && !novosErros.repitaSenha;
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
      <h1>Nova Senha</h1>
      <p>Informe abaixo sua nova senha.</p>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Senha"
          id="senha"
          name="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          erro={erros.senha}
        />

        <InputField
          label="Repita a Senha"
          id="repitasenha"
          name="repitasenha"
          type="password"
          value={repitaSenha}
          onChange={(e) => setRepitaSenha(e.target.value)}
          erro={erros.repitaSenha}
        />

        <Botao type="submit">Salvar</Botao>
      </form>
    </AuthLayout>
  );
}

export default NovaSenhaPage;
