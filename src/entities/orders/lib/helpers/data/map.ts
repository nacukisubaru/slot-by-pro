import { State } from 'entities/orders/model/types';

export const statusesMap = new Map([
	['appointed', 'Забронировано'],
	['visit_started', 'Гости пришли'],
	['visit_ended', 'Гости ушли'],
	['canceled', 'Отменено'],
	['in_progress', 'В процессе'],
	['visit_missed', 'Пропущен'],
	['waiting_list', 'Лист ожидания'],
]);

export const stateMap = new Map<State, string>([
	[State.WAITING, 'Гость скоро придёт'],
	[State.DELAY, 'Гость задерживается'],
	[State.ENDING, 'В зале'],
	[State.EXCEEDING, 'В зале'],
]);
