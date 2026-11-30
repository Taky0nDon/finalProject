function addToHistory(element, room) {
	// Add currently displayered story div and child nodes to history.
	// Copy nodes and give them unique IDs before adding to history
	let historyCopy = element.cloneNode(deep=true);
	let idNum = player.history.length + 1;
	let sceneText = room.longText ? room.text.join(" ") : room.text;
	historyCopy.id = `${element.id}-history-${idNum}`;
	historyCopy.childNodes.forEach((e) => {
		e.id = `${e.id}-history-${idNum}`;
		if (e.id.startsWith("story-text")) {
			e.textContent = sceneText;
		}
	});
	player.history.push(historyCopy);
}

function createButton(idNum) {
	newButton = document.createElement("button");
	newButton.type = "button"
	newButton.id = `choice-${idNum}-btn`;
	newButton.class = "choice-btn";
	return newButton;
}

function deleteChoiceButtons(buttonArray) {
	buttonArray.forEach( (b) => b.remove() );
}

function hideChoiceButtons(buttonArray) {
	buttonArray.forEach( (el) => { el.style.display = "none"; });
}

function showChoiceButtons(buttonArray) {
	buttonArray.forEach( (el) => { el.style.display = "flex"; });
}

function enterChamber() {
	changeScene(rooms.y0);
}

function backToTitle() {
	changeScene(rooms.title)
	setTimeout(changeScene, 3000, rooms[0]);
}

function computerExplodes() {
	changeScene(rooms.n0);
	choiceBtnArr[0].style.display = "flex";
	choiceBtnArr[0].textContent = "Start Over";
	choiceBtnArr[0].addEventListener("click", backToTitle);
}

function makeChoice(choices) {
	console.log(`DEBUG: choices ${choices}`)
	// TODO: delete debug print statements
	for (let i = 0; i < choiceBtnArr.length; i++) {
		let currentId = `choice-${i+1}-btn`
		if (event.currentTarget.id === currentId) {
			console.log(`DEBUG: should be executing ${choices[i]}`)
			choices[i]();
		}
	}
}

function resetEventListener(element) {
	element.removeEventListener("click", makeChoice); 
}

function updateSymbols(symbolToRemove) {
	delete symbols[symbolToRemove];
	rooms.backToChamber.branches = symbols;
}
