// Game loop won't start until all scripts and other assets are loaded.
window.addEventListener('load', function () {
	// If cookie doesn't exist that means form still has to be filled out
	// REQUIREMENT H (cookies)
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
hideChoiceButtons(choiceBtnArr);

const sceneTitleId = "scene-title";
const storyTextId = "story-text";
const playerStatusId = "player-status";
const formId = "player-form";

// get Element objects
// REQUIREMENT A (Element references)
const startBtnEl = document.getElementById("start-btn")
const storyContainer = document.getElementById("story-container")
const sceneTitleEl = document.getElementById(sceneTitleId);
const storyTextEl = document.getElementById(storyTextId);
const playerStatusEl = document.getElementById(playerStatusId);
const sanityMeterEl = document.getElementById("sanity");
const formEl = document.forms[0];
const imageTipEl = document.getElementById("image-tooltip");
const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");

// Create player object
const player = new Player();
const room = new Array();

// Global variable for room

// Save Button
saveBtn.addEventListener("click", function (event) {
    saveGameState(player);
});

// Load Button
loadBtn.addEventListener("click", function (event) {
    console.log("loading");
    try {
        loadGameState(player);
    }
    catch (error) {
		loadError();
        changeScene(room[0]);
    }

});

// Start Game (if not already filled in form)
startBtnEl.addEventListener("click", function (event) {
	console.log(`DEBUG: Start game button clicked`);
	event.preventDefault;
	const cookieAge = 60*60*24*30;
	const charName = document.getElementById("player-name").value;
	const charGender = document.getElementById("player-gender").value;
	document.cookie = `userName=${charName};max-age=${cookieAge}`
	document.cookie = `charGender=${charGender};max-age=${cookieAge}`;
});


function startGame() {
	// Hide form
	// REQUIREMENT L (modify style)
	formEl.style.display = "none";
	// Show choice buttons
	choiceBtnArr.forEach(function (el) {el.style.display = "flex";});
	// TODO: Make this dissolve away. setInterval opportunity?
	changeScene(rooms["titleScreen"])
    // Show title card for 2 seconds
	setTimeout(changeScene, 2000, rooms[0]);
}

// TODO: Move to js/functions.js
// Change DOM content based on player choices
function changeScene(room) {
	console.log(`DEBUG: rendering ${JSON.stringify(room, null, 2)}`);
	const roomImgEl = document.getElementById("room-img");
	// REQUIREMENT K (Change image src)
if (room.imgUrl) {
	// REQUIREMENT V (Image hover)
	roomImgEl.addEventListener("mouseover", function () {
		imageTipEl.style.display = "flex";
		imageTipEl.textContent= room.hoverText || room.title;
	});
	roomImgEl.addEventListener("mouseout", function () {
		imageTipEl.style.display = "none";
	});
    roomImgEl.src = room.imgUrl;
    roomImgEl.title = room.title || "";
    roomImgEl.alt = "Scene image";
} else {
    roomImgEl.src = "";
    roomImgEl.title = "";
    roomImgEl.alt = "";
}
	if (room.sound) {playSound(room.sound);}
    // Remove buttons from DOM 
    choiceBtnArr.forEach(function (btn) {btn.remove();});
    // Reset button array
    choiceBtnArr = [];
    // Create array which will hold the functions to be used as event handlers
	const choices = [];
    // For rooms with a lot of text, the text will be stored as an array of strings
    // This is the index of the currently displayed string.
	let longTextIdx = 0;

// REQUIREMENT O (track sanity)
 if (room.sanityChanged) {
    updateSanity(room.sanityChanged, player);
  }
    // Update title, text, and status
	// REQUIREMENT J (update textContent)
	sceneTitleEl.textContent = room.title;
	playerStatusEl.textContent = `Sanity: ${player.sanity}`;

	// Add event listeners to the buttons so we know how to proceed
    showChoices(room.branches, choices, choiceBtnArr);

    // Only runs if room has a longText field
	if (room.longText !== undefined) {
        // Hide buttons until all text has been shown.
        hideChoiceButtons(choiceBtnArr);
        // Creates element prompting player to hit space for more text
		let promptMoreText = document.createElement("span");
		promptMoreText.id = "next-text";
		// REQUIREMENT D (DOM element creation)
		promptMoreText.textContent = "Press SPACE or CLICK HERE to continue";
		if (document.getElementById("next-text") === null) {
			storyContainer.appendChild(promptMoreText);
		}

		function getMoreText() {
			// Update story text element
			storyTextEl.textContent = room.text[longTextIdx++];
			// Remove prompt once the final string is reached
			if (longTextIdx >= room.text.length) {
				promptMoreText.remove();
				// Show buttons now that text is finished
				showChoiceButtons(choiceBtnArr);
				return true;
			} else {
				return false;
			}
		}
        // Add event listener to show next string
		promptMoreText.addEventListener("click", function (event) {
			getMoreText();
		});
		// REQUIREMENT I (event listeners)
		// REQUIREMENT W (keyboard input)
		// REQUIREMENT R (keydown event)
		document.addEventListener("keydown",
			function continueText(event) {
                // Do nothing if any key other than SPACE is pressed
				if (event.key !== " ") return;
				// REQUIREMENT U (state flag)
				let finished = getMoreText();
				if (finished) document.removeEventListener("keydown", continueText);
			}
		);
	} else {
		storyTextEl.textContent = room.text;
	}

	addToHistory(storyContainer, room);
	
}

