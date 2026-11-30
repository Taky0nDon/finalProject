function createButton(idNum) {
	newButton = document.createElement("button");
	newButton.type = "button"
	newButton.id = `choice-${idNum}-btn`;
	newButton.class = "choice-btn";
	return newButton;
}

function deleteChoiceButtons(buttonArray) {
	// Reset button array and remove buttons from DOM.
	buttonArray.forEach( (b) => b.remove() );
	while (choiceBtnArr.length > 0) choiceBtnArr.pop();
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
	next.value  = event.currentTarget;
	// TODO: delete debug print statements
	for (let i = 0; i < choiceBtnArr.length; i++) {
		let currentId = `choice-${i+1}-btn`
		if (next.value.id === currentId) {
			console.log(`DEBUG: should be executing ${choices[i]}`)
			// Just return it?
			choices[i]();
		}
	}
}

function updateSymbols(symbolToRemove) {
	delete symbols[symbolToRemove];
	rooms.backToChamber.branches = symbols;
}

let collectedShards = [];

function updateInventoryUI() {
  const countEl = document.getElementById("shard-count");
  const listEl = document.getElementById("inventory-list");

  if (countEl && listEl) {
    countEl.textContent = collectedShards.length;
    listEl.textContent = collectedShards.length > 0 ? collectedShards.join(", ") : "None";
  }
}

function collectShard(shardName) {
  if (!collectedShards.includes(shardName)) {
    collectedShards.push(shardName);
    updateInventoryUI();
  }
}

function showSummary(outcome) {
  const shardCount = collectedShards.length;
  const shardList = shardCount > 0 ? collectedShards.join(", ") : "None";

  rooms.summary.pStatus = outcome;
  rooms.summary.text = `Outcome: ${outcome} | Shards Collected (${shardCount}/4): ${shardList}`;
  changeScene(rooms.summary);
}