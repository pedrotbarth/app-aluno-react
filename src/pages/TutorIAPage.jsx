import { useEffect, useRef, useState } from 'react';
import { useUsuario } from '../context/UsuarioContext';
import { perguntarAoTutor } from '../services/tutorIaService';
import { iniciais } from '../services/texto';
import AppLayout from '../components/AppLayout';

const MENSAGEM_INICIAL = {
  id: 'inicial',
  autor: 'tutor',
  texto: 'Olá! Sou o Tutor IA, assistente educacional do Portal do Aluno. Pergunte qualquer coisa sobre os conteúdos das suas disciplinas.',
};

function TutorIAPage() {
  const { usuario } = useUsuario();
  const [mensagens, setMensagens] = useState([MENSAGEM_INICIAL]);
  const [pergunta, setPergunta] = useState('');
  const [aguardandoResposta, setAguardandoResposta] = useState(false);
  const [erro, setErro] = useState('');
  const fimDaListaRef = useRef(null);

  useEffect(() => {
    fimDaListaRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens, aguardandoResposta]);

  async function handleEnviar(event) {
    event.preventDefault();

    const textoPergunta = pergunta.trim();
    if (!textoPergunta || aguardandoResposta) return;

    const mensagemUsuario = {
      id: `usuario-${Date.now()}`,
      autor: 'usuario',
      texto: textoPergunta,
    };

    const historicoAtualizado = [...mensagens, mensagemUsuario];

    setMensagens(historicoAtualizado);
    setPergunta('');
    setAguardandoResposta(true);
    setErro('');

    try {
      const textoResposta = await perguntarAoTutor(historicoAtualizado);

      const mensagemTutor = {
        id: `tutor-${Date.now()}`,
        autor: 'tutor',
        texto: textoResposta,
      };

      setMensagens((anterior) => [...anterior, mensagemTutor]);
    } catch (erroRequisicao) {
      setErro(erroRequisicao.message);
    } finally {
      setAguardandoResposta(false);
    }
  }

  return (
    <AppLayout>
      <div className="chat-tutor">
        <div className="chat-tutor__mensagens">
          {mensagens.map((mensagem) => (
            <div key={mensagem.id} className="chat-mensagem">
              <div className="chat-mensagem__avatar">
                {mensagem.autor === 'usuario' ? iniciais(usuario.nomeCompleto) : 'IA'}
              </div>
              <div className="chat-mensagem__corpo">
                <strong>{mensagem.autor === 'usuario' ? usuario.nomeCompleto : 'Tutor IA'}</strong>
                <p>{mensagem.texto}</p>
              </div>
            </div>
          ))}

          {aguardandoResposta && (
            <div className="chat-mensagem">
              <div className="chat-mensagem__avatar">IA</div>
              <div className="chat-mensagem__corpo">
                <strong>Tutor IA</strong>
                <p className="texto-apoio chat-digitando">
                  <span>.</span><span>.</span><span>.</span>
                </p>
              </div>
            </div>
          )}

          {erro && (
            <div className="chat-erro">
              <p className="mensagem-erro">{erro}</p>
            </div>
          )}

          <div ref={fimDaListaRef} />
        </div>

        <form onSubmit={handleEnviar} className="chat-tutor__entrada">
          <input
            type="text"
            placeholder="Pergunte alguma coisa"
            value={pergunta}
            onChange={(e) => setPergunta(e.target.value)}
            disabled={aguardandoResposta}
          />
          <button type="submit" disabled={aguardandoResposta || !pergunta.trim()} aria-label="Enviar pergunta">
            ↑
          </button>
        </form>
        <p className="chat-tutor__aviso texto-apoio">
          O Tutor pode cometer erros. Considere verificar informações importantes.
        </p>
      </div>
    </AppLayout>
  );
}

export default TutorIAPage;
