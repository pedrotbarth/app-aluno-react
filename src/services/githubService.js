export async function buscarUsuarioGitHub(username) {
  const resposta = await fetch(`https://api.github.com/users/${username}`);

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new Error(`Usuário "${username}" não foi encontrado no GitHub.`);
    }
    throw new Error('Não foi possível buscar os dados agora. Tente novamente em alguns instantes.');
  }

  const dados = await resposta.json();
  return dados;
}
