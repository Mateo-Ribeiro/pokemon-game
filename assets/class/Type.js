/**
 * class used for the creation of "type" object
 * 
 * @param {string} name
 * name of the type
 * 
 * @param {array} sup_str
 * an array of type name the type object is really effective against
 * 
 * @param {array} str
 * an array of type name the type object is effective against
 * 
 * @param {array} wkn
 * an array of type name the type object is ineffective against
 * 
 * @param {array} sup_wkn
 * an array of type name the type object is really ineffective against
 * 
 * @param {array} nll
 * an array of type name the type object is useless against
 */
class type {
	static id_counter = 0

	static type_data

	name;
	sup_str;
	str;
	wkn;
	sup_wkn;
	nll;
	id

	constructor(name, sup_str, str, wkn, sup_wkn, nll, id) {
		this.name = name
		this.sup_str = sup_str
		this.str = str
		this.wkn = wkn
		this.sup_wkn = sup_wkn
		this.nll = nll
		this.id = id
		type.id_counter++
	}
}
