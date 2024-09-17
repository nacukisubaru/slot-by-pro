import Konva from "konva";
import Game from "./game";
import { STATUSES, TABLE } from "./constants";

export class SandboxGame {
	game: Game | null = null; 
	constructor(stage: Konva.Stage | null) {
		if (stage) {
			this.game = new Game({stage, tables:[]});
			this.createGameField();
		}
	}

	createGameField() {
		const t1 = this.game?.addTable({
			form: TABLE.FORMS.SQUARE,
			capacity: 2,
			name: 's2',
			booked: 4,
			size: TABLE.SIZES.S,
		});
		t1?.setStatus(STATUSES.FREE);
		t1?.element.x(100);
		t1?.element.y(100);
		t1?.setInactiveAppearence();
	}
}