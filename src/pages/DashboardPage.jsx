import { useUsuario } from '../context/UsuarioContext';
import { useDisciplinas } from '../context/DisciplinasContext';
import Card from '../components/Card';
import AppLayout from '../components/AppLayout';

function saudacaoPorHorario() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
}

function DashboardPage() {
  const { usuario } = useUsuario();
  const { disciplinas, retomarEstudo } = useDisciplinas();

  const disciplinasEmCurso = disciplinas.filter((disciplina) => disciplina.status === 'Em curso');
  const tarefasPendentes = 2;

  return (
    <AppLayout>
      <h1>
        {saudacaoPorHorario()}, {usuario.nomePreferencia}.
      </h1>
      <p className="texto-apoio">
        Bem-vindo de volta à sua sessão de estudo focado. Você tem {tarefasPendentes} tarefas
        para esta semana e está atualmente adiantado em seu cronograma de leitura.
      </p>

      {disciplinasEmCurso.map((disciplina) => {
        const progressoCompleto = disciplina.progresso >= 100;

        return (
          <Card key={disciplina.id} className="card-disciplina-resumo">
            <div>
              <span className="badge badge--progresso">
                {progressoCompleto ? 'CONCLUÍDO' : 'EM PROGRESSO'}
              </span>
              <h3>{disciplina.nome}</h3>
              <p className="texto-apoio">Acompanhe seu progresso na disciplina.</p>
              <div className="barra-progresso">
                <div
                  className="barra-progresso__preenchida"
                  style={{ width: `${disciplina.progresso}%` }}
                />
              </div>
              <span className="barra-progresso__valor">{disciplina.progresso}%</span>
            </div>
            <button
              type="button"
              className="botao botao--primario"
              onClick={() => retomarEstudo(disciplina.id)}
              disabled={progressoCompleto}
            >
              {progressoCompleto ? 'Disciplina concluída' : 'Retomar Estudo →'}
            </button>
          </Card>
        );
      })}

      <div className="grid-indicadores">
        <Card className="card-indicador">
          <span>Tempo de Estudo</span>
          <strong>12h 45m</strong>
          <small>Esta semana</small>
        </Card>
        <Card className="card-indicador">
          <span>Tarefas Pendentes</span>
          <strong>{tarefasPendentes}</strong>
          <small>Próximo vencimento em 2 dias</small>
        </Card>
        <Card className="card-indicador">
          <span>Discussões com IA</span>
          <strong>8</strong>
          <small>Tópicos ativos</small>
        </Card>
      </div>
    </AppLayout>
  );
}

export default DashboardPage;
