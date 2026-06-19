import { createContext, useContext, useState } from 'react';
import { seedDisciplinas } from '../services/disciplinasService';

const DisciplinasContext = createContext(null);

const INCREMENTO_RETOMAR_ESTUDO = 15;
const PROGRESSO_MAXIMO = 100;

export function DisciplinasProvider({ children }) {
  const [disciplinas, setDisciplinas] = useState(seedDisciplinas);

  function retomarEstudo(idDisciplina) {
    setDisciplinas((anterior) =>
      anterior.map((disciplina) =>
        disciplina.id === idDisciplina
          ? {
              ...disciplina,
              progresso: Math.min(disciplina.progresso + INCREMENTO_RETOMAR_ESTUDO, PROGRESSO_MAXIMO),
              status: 'Em curso',
            }
          : disciplina,
      ),
    );
  }

  const valor = { disciplinas, retomarEstudo };

  return <DisciplinasContext.Provider value={valor}>{children}</DisciplinasContext.Provider>;
}

export function useDisciplinas() {
  const contexto = useContext(DisciplinasContext);
  if (contexto === null) {
    throw new Error('useDisciplinas deve ser usado dentro de um DisciplinasProvider.');
  }
  return contexto;
}
