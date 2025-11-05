/**
 * class used for the creation of "monster" object
 * 
 * @param {number} hlt
 * health stat of the monster
 * 
 * @param {number} atk
 * attack stat of the monster
 * 
 * @param {number} def
 * defence stat of the monster
 * 
 * @param {number} speatk
 * special attack stat of the monster
 * 
 * @param {number} spedef
 * special defence stat of the monster
 * 
 * @param {number} spd
 * speed stat of the monster
 * 
 * @param {string} name
 * name of the monster
 * 
 * @param {array of object} move
 * max lenght of 4
 * 
 * @param {array of object} type
 * max lenght of 2
 */
class monster {
	static uid_counter = 0

	static mon_data = [{
		hlt: 30,
		atk: 35,
		def: 25,
		speatk: 50,
		spedef: 40,
		spd: 20,
		name: "that guy",
		type: [new type("normal", [], [], [], [], ["phantom"])],
		move: [],
		id: 0
	},
	{
		hlt: 25,
		atk: 30,
		def: 35,
		speatk: 20,
		spedef: 45,
		spd: 25,
		name: "that weird",
		type: [new type("phantom", ["normal"], [], [], [], [])],
		move: [],
		id: 1
	},
	{
		hlt: 30,
		atk: 60,
		def: 15,
		speatk: 20,
		spedef: 45,
		spd: 35,
		name: "that angry",
		type: [new type("fire", ["grass"], ["ice"], ["water"], [], [])],
		move: [],
		id: 2
	},
	]

	hlt;
	atk;
	def;
	speatk;
	spedef;
	spd;
	name;
	type;
	move;
	status;
	id;
	uid
	constructor(data) {
		this.hlt = data.hlt
		this.atk = data.atk
		this.def = data.def
		this.speatk = data.speatk
		this.spedef = data.spedef
		this.spd = data.spd
		this.name = data.name
		this.type = data.type
		this.move = data.move
		this.status = null
		this.id = data.id
		this.uid = mon_id_counter
		monster.uid_counter++
	}
}
