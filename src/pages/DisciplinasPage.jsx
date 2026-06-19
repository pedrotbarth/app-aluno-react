import { useState } from 'react';
import { useDisciplinas } from '../context/DisciplinasContext';
import { buscarUsuarioGitHub } from '../services/githubService';
import Card from '../components/Card';
import AppLayout from '../components/AppLayout';

const USUARIO_GITHUB_POR_DISCIPLINA = {
  1: 'lucasbeskow',
  2: 'github',
  3: 'torvalds',
};

function DisciplinasPage() {
  const { disciplinas, retomarEstudo } = useDisciplinas();

  const [disciplinaSelecionada, setDisciplinaSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [perfilProfessor, setPerfilProfessor] = useState(null);

  async function handleAcessarDisciplina(disciplina) {
    setDisciplinaSelecionada(disciplina.id);
    setCarregando(true);
    setErro('');
    setPerfilProfessor(null);

    try {
      const username = USUARIO_GITHUB_POR_DISCIPLINA[disciplina.id] || 'github';
      const dados = await buscarUsuarioGitHub(username);
      setPerfilProfessor(dados);
    } catch (erroRequisicao) {
      setErro(erroRequisicao.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <AppLayout>
      <h1>Minhas Disciplinas</h1>

      <div className="grid-disciplinas">
        {disciplinas.map((disciplina) => {
          const progressoCompleto = disciplina.progresso >= 100;

          return (
            <Card key={disciplina.id} className="card-disciplina">
              <div className="card-disciplina__cabecalho">
                <div>
                  <h3>{disciplina.nome}</h3>
                  <p className="texto-apoio">{disciplina.professor.toUpperCase()}</p>
                </div>
                <span
                  className={
                    disciplina.status === 'Em curso'
                      ? 'badge badge--ativo'
                      : 'badge badge--inativo'
                  }
                >
                  {disciplina.status.toUpperCase()}
                </span>
              </div>

              <div className="card-disciplina__progresso">
                <span>Progresso</span>
                <span>{disciplina.progresso}%</span>
              </div>
              <div className="barra-progresso">
                <div
                  className="barra-progresso__preenchida"
                  style={{ width: `${disciplina.progresso}%` }}
                />
              </div>

              <div className="card-disciplina__acoes">
                <button
                  type="button"
                  className="botao botao--secundario botao--bloco"
                  onClick={() => handleAcessarDisciplina(disciplina)}
                >
                  Acessar Disciplina
                </button>
                <button
                  type="button"
                  className="botao botao--primario botao--bloco"
                  onClick={() => retomarEstudo(disciplina.id)}
                  disabled={progressoCompleto}
                >
                  {progressoCompleto ? 'Concluída' : 'Retomar Estudo'}
                </button>
              </div>

              {disciplinaSelecionada === disciplina.id && (
                <div className="painel-professor">
                  {carregando && <p className="texto-apoio">Carregando dados do professor...</p>}

                  {!carregando && erro && <p className="mensagem-erro">{erro}</p>}

                  {!carregando && !erro && perfilProfessor && (
                    <div className="tutor-card-resultado tutor-card-resultado--compacto">
                      <img
                        src={perfilProfessor.avatar_url}
                        alt={`Avatar de ${perfilProfessor.login}`}
                      />
                      <div>
                        <h4>{perfilProfessor.name || perfilProfessor.login}</h4>
                        <p className="texto-apoio">@{perfilProfessor.login}</p>
                        <p className="texto-apoio">
                          {perfilProfessor.public_repos} repositórios públicos
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </AppLayout>
  );
}

export default DisciplinasPage;
