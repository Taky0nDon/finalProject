function loadError() {
        let errBox = document.createElement("dialog")
        let errP = document.createElement("p")
        let errText = document.createTextNode("You cannot load without saving first.");
        let closeBtn = document.createElement("button")
        closeBtn.textContent = "OK";
        errP.appendChild(errText);
        errBox.appendChild(errP);
        errBox.appendChild(closeBtn);    
        storyContainer.append(errBox);
        errBox.showModal();
        closeBtn.addEventListener("click", function () {
            errBox.close();
        });
}

function playSound(soundPath) {
  const sfx = new Audio(soundPath);
  sfx.play().catch((err) => console.warn("Audio failed:", err));
}

function saveGameState(player) {
    let stateToSave = JSON.stringify(player);
    localStorage.setItem("state", stateToSave);
}

function loadGameState(player) {
    stateToLoad = JSON.parse(localStorage.getItem("state"));
    for (field in stateToLoad) {
        player[field] = stateToLoad[field];
    }
	try {
    changeScene(player.lastRoom);
	} catch (err) {
		// REQUIREMENT F
		console.log("Unable to load saved game.");
		console.log(`Saved state: ${localStorage.getItem("state")}`);
		console.log("State could not be loaded.");
}

function showChoices(branches, choicesArray, choiceBtnArr) {
    if (branches) {
        for (let branch in branches) {
            if (!branches.hasOwnProperty(branch)) continue;
            let fn = branches[branch][1];
            choicesArray.push(fn);

            let newButton = document.createElement("button");
            newButton.type = "button";
            newButton.id = `choice-${choicesArray.length}-btn`;
            newButton.className = "choice-btn";

            // If a 3rd item (image path) exists, add an icon + text
            if (branches[branch][2]) {
                let icon = document.createElement("img");
                icon.src = branches[branch][2];
                icon.alt = branches[branch][0];
                icon.title = branches[branch][0];
                icon.className = "choice-icon";
                newButton.appendChild(icon);
                newButton.appendChild(document.createTextNode(" " + branches[branch][0]));
            } else {
                newButton.innerText = branches[branch][0];
            }

            choiceBtnArr.push(newButton);
            document.getElementById("button-group").appendChild(newButton);
        }

        choiceBtnArr.forEach(function getChoice(el, idx) {
            el.addEventListener("click", choicesArray[idx]);
        });
    }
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

function createTimerEl(seconds) {
    const newSpan = document.createElement("span");
    const newSpanText = document.createTextNode(seconds);
    newSpan.appendChild(newSpanText);
    return newSpan
}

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

function resetEventListener(element) {
	element.removeEventListener("click", makeChoice); 
}

function updateSymbols(symbolToRemove) {
	delete symbols[symbolToRemove];
	rooms.backToChamber.branches = symbols;
}

let collectedShards = [];

function updateInventoryUI() {
    const countEl = document.getElementById("shard-count");
    const shardListEl = document.getElementById("inventory-list-shards");
    const itemListEl = document.getElementById("inventory-list-items");

    if (countEl && shardListEl) {
        countEl.textContent = collectedShards.length;

       
        if (collectedShards.length > 0) {
            shardListEl.innerHTML = collectedShards.map(shard => `
                <span class="inv-entry">
                    <img src="img/green-shard.png" alt="${shard}" title="${shard}"> ${shard}
                </span>
            `).join(", ");
        } else {
            shardListEl.textContent = "None";
        }

        
        if (player.inventory.contents.length > 0) {
            itemListEl.innerHTML = player.inventory.contents.map(item => `
                <span class="inv-entry">
                    <img src="${item.imgsrc}" alt="${item.name}" title="${item.description || item.name}"> ${item.name}
                </span>
            `).join(", ");
        } else {
            itemListEl.textContent = "None";
        }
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
let score = 0;
let sanity = 100;

function updateScore(points) {
  score += points;
  const scoreDisplay = document.getElementById("score-display");
  if (scoreDisplay) scoreDisplay.textContent = score;
}

function updateSanity(amount) {
  sanity += amount;
  if (sanity > 100) sanity = 100;
  if (sanity < 0) sanity = 0;

  const sanityDisplay = document.getElementById("sanity-display");
  if (sanityDisplay) sanityDisplay.textContent = sanity;

  const sanityBar = document.getElementById("sanity-bar");
  if (sanityBar) sanityBar.value = sanity;
}

function playSound(soundFile) {
  const sfx = new Audio(soundFile);
  sfx.play().catch((err) => {
    console.warn("Audio playback blocked or file missing:", err);
  });
}
function playSound(soundPath) {
  const sfx = new Audio(soundPath);
  sfx.play().catch((err) => console.warn("Audio failed:", err));
}
