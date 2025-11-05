class graphics {
	static graphics_location = document.getElementById("game_battle")

	game_log;


	constructor(game) {
		this.game_log = game
	}

	choice_reload(mon) {
		let select_div = document.createElement("div")
		select_div.setAttribute('id', "selection_div_" + i)
		select_div.setAttribute('style', "grid-row-start:7; grid-row-end:25; grid-column-start:" + (9 + (24 * i)) + "; grid-column-end:" + (30 + (24 * i)))
		graphics.graphics_location.appendChild(select_div)
	}

	reload() {
		if (this.game_log.state === "monster_selection") {
			graphics.graphics_location.setAttribute("style", 'background-image: url("assets/img/ui/choice.png");')
			graphics.graphics_location.innerHTML = ""
			selected_mons = game.random_selection()
			selected_mons.foreach()
		}
	}
}
test = new game()
test1 = new graphics(test)
test1.reload()