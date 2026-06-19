export function validarEmail(email) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    return 'O e-mail é obrigatório.';
  }
  if (!regexEmail.test(email)) {
    return 'Informe um e-mail válido.';
  }
  return '';
}

export function validarObrigatorio(valor, mensagem = 'Este campo é obrigatório.') {
  if (!valor || !valor.trim()) {
    return mensagem;
  }
  return '';
}

export function validarSenha(senha) {
  if (!senha) {
    return 'A senha é obrigatória.';
  }
  if (senha.length < 6) {
    return 'A senha deve ter no mínimo 6 caracteres.';
  }
  return '';
}

export function validarCpf(cpf) {
  const apenasNumeros = cpf.replace(/\D/g, '');
  if (!cpf.trim()) {
    return 'O CPF é obrigatório.';
  }
  if (apenasNumeros.length !== 11) {
    return 'Informe um CPF válido com 11 dígitos.';
  }
  return '';
}
