// Game loop won't start until all scripts and other assets are loaded.
window.addEventListener('load', function () {
	// If cookie doesn't exist that means form still has to be filled out
	if (!document.cookie) return;
	let cookies = document.cookie.split("; ");
	console.log(`DEBUG: ${cookies}`);
	for (let c of cookies) {
		let cName, cValue;
		[cName, cValue] = c.split("=");
		console.log(`DEBUG: cookie name: ${cName} cookie valu: ${cValue}`);
		// Only have to fill out form once.
		if (cName === "userName") {
			player.name = cValue;
		}
		if (cName === "charGender") {
			player.gender = cValue;
		}
	}
	startGame();
});

// Hide choice buttons until form is completed.
const choiceBtnArr = Array.from(document.getElementsByClassName("choice-btn"));
choiceBtnArr.forEach((b) => b.style.display = "none");

const sceneTitleId = "scene-title";
const storyTextId = "story-text";
const playerStatusId = "player-status";
const formId = "player-form";

// get Element objects
const startBtnEl = document.getElementById("start-btn")
const storyContainer = document.getElementById("story-container")
const sceneTitleEl = document.getElementById(sceneTitleId);
const storyTextEl = document.getElementById(storyTextId);
const playerStatusEl = document.getElementById(playerStatusId);
const formEl = document.forms[0];

startBtnEl.addEventListener("click", function (event) {
	console.log(`DEBUG: Start game button clicked`);
	event.preventDefault;
	const cookieAge = 60*60*24*30;
	const charName = document.getElementById("player-name").value;
	const charGender = document.getElementById("player-gender").value;
	document.cookie = `userName=${charName};max-age=${cookieAge}`
	document.cookie = `charGender=${charGender};max-age=${cookieAge}`;
});
// Create player object

const player = new Player();

function startGame() {
	// Hide form
	formEl.style.display = "none";
	// Show choice buttons
	choiceBtnArr.forEach(function (el) {el.style.display = "flex";});
	// TODO: Make this dissolve away. setInterval opportunity?
	changeScene(rooms["titleScreen"])
	setTimeout(changeScene, 2000, rooms[0]);
	
}

// instead of separate arguments for btn text and branches bool, pass obj?
function changeScene(room) {
	if (room.sound) {
  playSound(room.sound);}
	let longTextIdx = 0;
	sceneTitleEl.textContent = room.title;
	storyTextEl.textContent = room.longText ? room.text[longTextIdx++] : room.text;
	playerStatusEl.textContent = room.pStatus;

 if (room.sanityChange !== undefined) {
    updateSanity(room.sanityChange);
  }
function playSound(soundPath) {
  const sfx = new Audio(soundPath);
  sfx.play().catch((err) => console.warn("Audio failed:", err));
}
	if (room.longText) {
		let promptMoreText = document.createElement("span");
		promptMoreText.textContent = "Press SPACE to continue";
		storyContainer.appendChild(promptMoreText);
		document.addEventListener("keydown",
			function continueText(event) {
				if (event.key !== " ") return;
				storyTextEl.textContent = room.text[longTextIdx++];
				if (longTextIdx >= room.text.length) {
					promptMoreText.remove();
					document.removeEventListener("keydown", continueText);
				}
			}
		);
	}

	console.log(`DEBUG: Adding to history...`);
	addToHistory(storyContainer, room);
	let choices = [];
	deleteChoiceButtons(choiceBtnArr);
	// Add event listeners to the buttons so we know how to proceed
	if (room.branches) {
		for (let branch in room.branches){
			console.log(Object.keys(room.branches[branch]));
			console.log(Object.values(room.branches[branch]));
			if (!room.branches.hasOwnProperty(branch)) continue;
			let fn = room.branches[branch][1]
			console.log(`DEBUG: Putting function ${fn} in choices arr`);
			choices.push(fn);
			newButton = document.createElement("button");
			newButton.type = "button"
			newButton.id = `choice-${choices.length}-btn`;
			newButton.class = "choice-btn";
			newButton.innerText = room.branches[branch][0];
			choiceBtnArr.push(newButton);
			document.getElementById("button-group").appendChild(newButton);
		}

		choiceBtnArr.forEach(function getChoice(el, idx) {
			console.log(`DEBUG: ${idx}`);
			el.addEventListener("click", choices[idx]);
		})
	}
	
	choiceBtnArr.forEach(function getChoice(el) {
		el.addEventListener("click", (event) => {
			makeChoice(choices);
		});
	})

	showChoiceButtons(choiceBtnArr);
}

