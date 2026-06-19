import { useState } from 'react';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { validarEmail } from '../services/validacao';

function EsqueciSenhaPage() {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const erroEmail = validarEmail(email);
    setErro(erroEmail);

    if (erroEmail) {
      return;
    }

    setEnviado(true);
  }

  return (
    <AuthLayout>
      <h1>Esqueci minha senha</h1>
      <p>Informe seu e-mail para enviarmos o link para redefinir sua senha.</p>

      {enviado && (
        <div className="auth-sucesso">
          Se este e-mail estiver cadastrado, você receberá um link em breve.
        </div>
      )}

      {!enviado && (
        <form onSubmit={handleSubmit}>
          <InputField
            label="Endereço de e-mail"
            id="email"
            name="email"
            type="text"
            placeholder="user@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            erro={erro}
          />

          <Botao type="submit">Enviar</Botao>
        </form>
      )}
    </AuthLayout>
  );
}

export default EsqueciSenhaPage;
