const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODELO = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `Você é o Tutor IA, um assistente educacional do Portal do Aluno da Academia SATC.
Seu papel é ajudar estudantes de Engenharia de Software com dúvidas sobre as disciplinas do curso.
Responda sempre em português brasileiro, de forma clara, didática e objetiva.
Se a pergunta não for relacionada a conteúdo acadêmico, redirecione gentilmente o aluno para o foco nos estudos.`;

export async function perguntarAoTutor(historico) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error(
      'Chave de API da Groq não configurada. Crie um arquivo .env com VITE_GROQ_API_KEY=sua_chave.'
    );
  }

  const mensagensParaApi = historico
    .filter((msg) => msg.autor !== 'sistema')
    .map((msg) => ({
      role: msg.autor === 'usuario' ? 'user' : 'assistant',
      content: msg.texto,
    }));

  const resposta = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODELO,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...mensagensParaApi,
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!resposta.ok) {
    const erroJson = await resposta.json().catch(() => null);
    const mensagemApi = erroJson?.error?.message;

    if (resposta.status === 401) {
      throw new Error('Chave de API inválida ou expirada. Verifique o arquivo .env.');
    }
    if (resposta.status === 429) {
      throw new Error('Limite de requisições atingido. Aguarde alguns instantes e tente novamente.');
    }
    throw new Error(mensagemApi || `Erro na API da Groq (status ${resposta.status}).`);
  }

  const dados = await resposta.json();
  return dados.choices[0].message.content;
}
