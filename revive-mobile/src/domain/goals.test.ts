import { describe, expect, it } from '@jest/globals';
import { calculateGoalProgress } from './goals';
import type { Addiction, Goal } from './types';
import { calculateGoalProgress as panelProgress } from '../../../revive-painel/src/utils/goalProgress';

const goal: Goal = { id: 'g', usuario_id: 'u', descricao_meta: 'Meta' };
const habit: Addiction = { id: 'h', usuario_id: 'u', nome_vicio: 'Hábito', data_inicio: '2026-01-01', dias_abstinencia: 15, valor_economizado: 75 };

describe('progresso de metas', () => {
  it('calcula dias e respeita o início de hoje', () => {
    expect(calculateGoalProgress({ ...goal, dias_objetivo: 30 }, habit)).toBe(50);
    expect(calculateGoalProgress({ ...goal, dias_objetivo: 20, iniciar_hoje: true, dias_abstinencia_inicio: 5 }, habit)).toBe(50);
  });
  it('calcula valor e prioriza dias quando ambos existem', () => {
    expect(calculateGoalProgress({ ...goal, valor_objetivo: 100, iniciar_hoje: 'true', valor_economizado_inicio: 25 }, habit)).toBe(50);
    expect(calculateGoalProgress({ ...goal, dias_objetivo: 30, valor_objetivo: 100 }, habit)).toBe(50);
  });
  it('retorna 100 para concluída e 0 sem hábito', () => {
    expect(calculateGoalProgress({ ...goal, concluida: true }, null)).toBe(100);
    expect(calculateGoalProgress(goal, null)).toBe(0);
  });
  it('limita o resultado entre 0 e 100', () => {
    expect(calculateGoalProgress({ ...goal, dias_objetivo: 10 }, habit)).toBe(100);
    expect(calculateGoalProgress({ ...goal, dias_objetivo: 10, iniciar_hoje: true, dias_abstinencia_inicio: 20 }, habit)).toBe(0);
  });
  it('calcula o progresso de uma meta pendente sem alterar a regra do painel', () => {
    expect(calculateGoalProgress({ ...goal, pending: true, dias_objetivo: 30 }, habit)).toBe(50);
  });
  it('mantém paridade com o painel', () => {
    for (const item of [goal, { ...goal, dias_objetivo: 30 }, { ...goal, valor_objetivo: 100 }, { ...goal, dias_objetivo: 30, valor_objetivo: 100 }, { ...goal, concluida: true }, { ...goal, pending: true }, { ...goal, dias_objetivo: 10, iniciar_hoje: 'true', dias_abstinencia_inicio: 20 }]) {
      expect(calculateGoalProgress(item, habit)).toBe(panelProgress(item, habit));
      expect(calculateGoalProgress(item, null)).toBe(panelProgress(item, null));
    }
  });
});
