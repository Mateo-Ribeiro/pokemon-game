class status_move extends move {
	status_inflicted;

	constructor(name, acc, type, status) {
		super(name, 0, acc, 0, type, false)
		this.status_inflicted = status
	}
}
