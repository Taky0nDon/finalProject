// REQUIREMENT E
class RoomManager {
	constructor(symbols) {
		this.symbols = symbols;
	}

	removeSymbol(symbol) {
		this.symbols = this.symbols.filter((e) => e != symbol); 
	}
}

class Player {
	constructor(name,
		        gender,
		) {
		this.name = name;
		this.gender = gender;
		this.history = [];
		this.inventory = new Inventory();
		this.numShards = 0;
		this.pathsTaken = [];
		this.sanity = 100;
        this.currentRoom = null;
	}
}

class Inventory {
	constructor() {
		this.contents = [];
		this.list = [];
	}
	addItem(item) {
		this.contents.push(item);
		this.list.push(item.name);
		updateInventoryUI();
	}
	contains(item) {
		return this.list.includes(item.name);
	}
}

class Item {
	constructor(name, description, imgSrc){
		this.name = name;
		this.description = description;
		this.imgsrc = imgSrc;
	}
}

class stats{
	constructor(player,
				history
		) {
		this.player = player,
		this.history = history
	}
}

