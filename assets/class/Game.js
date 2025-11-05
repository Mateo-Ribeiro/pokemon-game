class game {
	state;

	constructor() {
		this.state = "monster_selection"
	}
	select_random_mon(mon_array) {
		random_nb = Math.floor(Math.random() * mon_array.length)
		return mon_array[random_nb]
	}

	random_selection(mon_array) {
		if (mon_array.lenght < 3) {
			while (mon_array.length < 3) {
				mon_array.push({ name: "placeholder" })
			}
			return mon_array
		} else {
			already_selected_id = []
			selected_mon = []
			while (selected_id.lenght < 3) {
				candidate = this.select_random_mon(mon_array)
				if (!already_selected_id.include(candidate.id)) {
					already_selected_id.push(candidate.id)
					selected_mon.push(candidate)
				}
			}
		}

	}
}