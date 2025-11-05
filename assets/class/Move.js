/**
 * class used for the creation of "move" object
 * 
 * @param {string} name
 * name of the move
 * 
 * @param {number} pwr
 * power of the move
 * 
 * @param {number} acc
 * accuracy of the move, must be between 0 and 256 included
 * 
 * @param {number} crit_chn
 * chance of the move being critical, must be between 0 and 256 included
 * 
 * @param {type} type
 * type of the move
 * 
 * @param {boolean} is_spe
 * boolean which say if the move is special or not
 */
class move {
	static id_counter = 0

	name;
	pwr;
	acc;
	crit_chn;
	type;
	pp;
	is_spe;
	id

	constructor(name, pwr, acc, crit_chn, type, pp, is_spe) {
		this.name = name
		this.pwr = pwr
		this.acc = acc
		this.crit_chn = crit_chn
		this.type = type
		this.pp = pp
		this.is_spe = is_spe
		this.id = move_id_counter
		move.id_counter++
	}
}
