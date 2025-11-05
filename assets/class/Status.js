class status {
	name;
	effect;
	max_turn;
	turn_count

	constructor(name, effect, max_turn) {
		this.name = name
		this.effect = effect
		this.max_turn = max_turn
		this.turn_count = 0
	}

	turn_inc() {
		this.turn_count++
	}
	turn_check() {
		return this.max_turn <= this.turn_count
	}
}
