import { OrderUIState, Status } from "entities/orders/model/types";

export const statusesMap = new Map([
	['appointed', 'Забронировано'],
	['visit_started', 'Гости пришли'],
	['visit_ended', 'Гости ушли'],
	['canceled', 'Отменено'],
	['in_progress', 'В процессе'],
	['visit_missed', 'Пропущен'],
	['waiting_list', 'Лист ожидания'],
]);

export const stateMap = new Map([
	['appointed', 'Забронировано'],
	['visit_started', 'Гости пришли'],
	['visit_ended', 'Гости ушли'],
	['canceled', 'Отменено'],
	['in_progress', 'В процессе'],
	['visit_missed', 'Пропущен'],
	['waiting_list', 'Лист ожидания'],
]);

export const stateUIMap = new Map<Status, OrderUIState>([
	['appointed', OrderUIState.INFO],
	['visit_started', OrderUIState.WARNING],
	['visit_ended', OrderUIState.DEFAULT],
	['canceled', OrderUIState.DEFAULT],
	['in_progress', OrderUIState.DEFAULT],
	['visit_missed', OrderUIState.DANGER],
	['waiting_list', OrderUIState.DEFAULT],
]);
