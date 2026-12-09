import { asNumber } from './metrics';
import type { Addiction, Goal } from './types';

export function calculateGoalProgress(goal: Goal | null | undefined, habit: Addiction | null | undefined): number {
  if (!goal) return 0;
  if (goal.concluida === true || (goal.concluida as unknown) === 'true') return 100;
  if (!habit) return 0;

  const usesBaseline = goal.iniciar_hoje === true || goal.iniciar_hoje === 'true';
  const currentDays = asNumber(habit.progresso ? habit.progresso.sequencia_atual_dias : habit.dias_abstinencia);
  const currentSavings = asNumber(habit.progresso ? habit.progresso.economia_sequencia?.valor_estimado : habit.valor_economizado);
  const targetDays = asNumber(goal.dias_objetivo);
  const targetSavings = asNumber(goal.valor_objetivo);
  const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));
  if (targetDays > 0) return clamp(Math.max(0, currentDays - (usesBaseline ? asNumber(goal.dias_abstinencia_inicio) : 0)) / targetDays * 100);
  if (targetSavings > 0) return clamp(Math.max(0, currentSavings - (usesBaseline ? asNumber(goal.valor_economizado_inicio) : 0)) / targetSavings * 100);
  return 0;
}
