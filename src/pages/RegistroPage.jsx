import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { validarCpf } from '../services/validacao';

function RegistroPage() {
  const [cpf, setCpf] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  function handleProsseguir() {
    const erroCpf = validarCpf(cpf);
    setErro(erroCpf);

    if (erroCpf) {
      return;
    }

    navigate('/registro/dados', { state: { cpf } });
  }

  return (
    <AuthLayout>
      <span className="auth-passo">Passo 1 de 2</span>
      <h1>Cadastre-se</h1>
      <p>Por favor insira seu CPF para prosseguir.</p>

      <InputField
        label="CPF"
        id="cpf"
        name="cpf"
        type="text"
        placeholder="000.000.000-00"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
        erro={erro}
      />

      <Botao onClick={handleProsseguir}>Prosseguir</Botao>
    </AuthLayout>
  );
}

export default RegistroPage;
