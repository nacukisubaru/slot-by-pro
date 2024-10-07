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

// TODO add current properties
export const stateTextMap = new Map([
	[State.WAIT, 'Гость скоро придёт'],
	[State.LATE, 'Гость задерживается'],
	[State.ARCHIVE, 'Архивная карточка'],
	[State.HALL, 'В зале'],
	[State.LIST, 'Лист ожидания'],
]);
