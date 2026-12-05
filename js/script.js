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
let choiceBtnArr = Array.from(document.getElementsByClassName("choice-btn"));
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
const gamestate = new GameState();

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
    // Remove buttons from DOM 
    choiceBtnArr.forEach(function (btn) {btn.remove();});
    // Reset button array
    choiceBtnArr = [];
    console.log(`DEBUG: Choice Button Arr: ${choiceBtnArr}`);
    console.log(`DEBUG: Room: ${JSON.stringify(room)}`);
	const choices = [];
	let longTextIdx = 0;
	sceneTitleEl.textContent = room.title;
	storyTextEl.textContent = room.longText ? room.text[longTextIdx++] : room.text;
	playerStatusEl.textContent = room.pStatus;


	hideChoiceButtons(choiceBtnArr);
    console.log(`room.longText: ${room.longText}`);
	if (room.longText !== undefined) {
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
                    showChoices(room.branches, choices, choiceBtnArr);
				}
			}
		);
	}
    else {
        console.log("DEBUG ELSE BRANCH");
        showChoices(room.branches, choices, choiceBtnArr);
    }

	console.log(`DEBUG: Adding to history...`);
	addToHistory(storyContainer, room);
	// Add event listeners to the buttons so we know how to proceed
	
	choiceBtnArr.forEach(function getChoice(el) {
		el.addEventListener("click", (event) => {
			makeChoice(choices);
		});
	})


	//showChoiceButtons(choiceBtnArr);
}

