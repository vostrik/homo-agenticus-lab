// Продуктовая аналитика: события пишутся в память процесса.
// Выгрузку в хранилище делает отдельная задача, здесь — только запись.
export interface AnalyticsEvent {
  name: string;
  props: Record<string, unknown>;
  at: string;
}

export const events: AnalyticsEvent[] = [];

export function track(name: string, props: Record<string, unknown> = {}): void {
  events.push({ name, props, at: new Date().toISOString() });
}
