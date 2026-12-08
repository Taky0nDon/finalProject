let timerId;
let symbols = {
			eye: ["Glowing eye",
				() => changeScene(rooms.eyeStart), "img/eye.png"
			],
			questionMark: ["Shimmering question mark",
				() => changeScene(rooms.qmStart), "img/question-mark.png"
			],
			skull: ["Throbbing Skull",
				() => changeScene(rooms.skullStart), "img/skull.png"
			],
			spiral: ["Spinning spiral",
				() => changeScene(rooms.spiralStart), "img/spiral.png"
			],
	
}

const rooms = {
	summary: {
		title: "Summary here",
		text: "Player stats",
		pStatus: "Win/Lose",
		branches: false
	},
	// TODO: Make title  move up from bottom to position and put by line
	titleScreen: {
		title: "Between the Interpolated",
		text: "",
		pStatus: "",
		branches: false,
	},
	0: {
		title: "The flickering blue light is hypnotic. Red and pixelated letters throb and ask a simple question: ", 
		text: "DO YOU WANT TO DOWNLOAD DEMIURGE.EXE?",
		pStatus: "Curious",
		branches: {
			yes: ["Yes", function () {changeScene(rooms.y0);}],
			no: ["No", function () {
					changeScene(rooms.n0);
					choiceBtnArr[0].style.display = "flex";
					choiceBtnArr[0].textContent = "Start Over";
					choiceBtnArr[0].addEventListener("click", backToTitle);
			}]
		}
	},
	n0: {
		title: "Did you think this was a game?",
		text: "Your computer exploded, leaving nothing but charred walls and an unpleasant aroma.",
		pStatus: "Crispy",
		branches: {
			gameOver:
				["Start Over", () => {
					changeScene(rooms.titleScreen);
					setTimeout(changeScene, 3000, rooms[0]);
					}
				]
		}
	},
	y0: {
		title: "The Chamber of Choice",
		text: [
			"Your webcam turns on and you stare at your own confused face. But something isn't right. Things are changing. The bare walls of your meager dwelling transform into massive stone blocks."
		],
		pStatus: "Alarmed",
		branches: {
			...symbols
		},
	},
	//TODO: make sure this uses the new shard system
	earnedShard: {
		title: "You have discovered a shard!",
		text: "The weird jagged little crystal floats and spins, and you can't help yourself. You reach out and grab it. Miraculously, you don't die.",
		pStatus: "One little shard richer",
	},
	eyeStart: {
		title: "Ahab Unbound",
		text: ["You find yourself in a small room, staring into the worn face of a grizzled man you can only describe as a Sailor Wizard. Much to your dismay, he speaks, as evidenced by the sudden scent of unburied fish...","'You get but one chance to prove your worth to me, and I will not repeat myself. Answer quickly. You are stranded, ice bound, and spot an albatross. What do you do?'"],
		longText: true,
		pStatus: "Incredulous",
		branches: {
			shootAlbatross: ["Shoot it.",
				function () {
					sword = new Item("Fiendish Sword",
						"The blade is light and sharp. Perfect for murdering innocent birds, you freak.",
						"img/fiendishSword.png"
					);
					player.inventory.addItem(sword);
					changeScene(rooms.eyeFork);
					timerId = setTimeout(function () {
						changeScene(rooms.timeOut);
					}, 3000);
                    console.log("shot albatross");
				}
			],
			feedAlbatross: ["Feed it.",
				function () {
					player.numShards++;
					changeScene(rooms.earnedShard);
					setTimeout(changeScene, 3000, rooms.chanceToGoBack);
                    console.log("fed albatross");
				}
			]
		},
	},
	chanceToGoBack: {
		title: "Proceed?",
		text: "Along with the shard you've just earned comes an opportunity. Do you wish to return to your normal, mundane, somewhat sad life? Or will you stick it out and see what else this strange place has in store for you?",
		pStatus: "Optimistic",
		branches: {
			goOn: ["Go on.", function () {
				changeScene(rooms.eyePodium);
			}],
			goBack: ["Go back.", function () {
				showSummary("Draw - You get your old life back. Whether that is a good thing is up to you.");
			}]
		}
	},
	timeOut: {
		title: "Patience is a Virtue",
		text: "Your noble commitment to deliberation has been rewarded. What you thought was a fork changes before your eyes into a single door.",
		pStatus: "Satisfied",
		branches: {
			enter: ["Open the Door", function () {
				//TODO: WHAT HAPPENS?
				showSummary("Win - You're out of the dungeon.");
			}]
		}
	},
	eyeFork: {
		title: "A Fork in the Road",
		text: "The corridor comes to abrupt end and you are forced to make a choice. Both seem equally dismal.",
		pStatus: "Wishing for a compass",
		branches: {
			left: ["Go left.", function () {
				clearTimeout(timerId);
				changeScene(rooms.eyePodium);
				collectShard("Lectern Shard");
			}],
			right: ["Go right.", function () {
				clearTimeout(timerId);
				changeScene(rooms.consumedByGnosticator);
			}],
		},
	},
	eyePodium: {
		title: "Cavern of the Lectern",
		text: "You enter a large room, dark and empty. The sole source of illumination is a sputtering torch mounted to an ornate podium. A tattered tome lies beneath the torch light.",
		pStatus: "",
		branches: {
			0: ["Inspect the book.", function () {
				changeScene(rooms.eyeInspectBook);
                const countdownLength = 10;
                const timerEl = createTimerEl(countdownLength);
                timerEl.display = "flex";
                playerStatusEl.appendChild(timerEl);
                let timer = setInterval(function () {
                    timerEl.textContent = parseInt(timerEl.textContent) - 1;
                    if (+timerEl.textContent == 0) {
                        clearInterval(timer);
                        // changeScene();
						try {
							submitKnowledgeBtn.remove();
							inputE.remove();
							showSummary("Lose - You Failed to Satisfy the Tome");
						} catch (err) {
							showSummary("Lose - You Failed to Satisfy the Tome");
						}

                    }
                }, 1050);
			}],
		}
	},
	eyeInspectBook: {
		title: "Contribute or perish",
		text: ["An elegeant fountain pens float down from the gloom, accompanied by a horrid groaning",
            "The torch flares up, enough to reveal the walls. It doesn't take long to realize ",
            "that they're closing enough. A voice threatens to shatter your skull:",
            "'What pleasure I take in hubris such as yours. Justify yourself, prove yourself worthy of the privilege of beholding my tome. The only way to stop the walls is to contribute to the knowledge of the realm.'"],
		pStatus: "Cowering",
		branches: {
			// REQUIREMENT X, Y (user text input, text input validation)
			0: ["Enter Knowledge", function () {
				let thisButton = choiceBtnArr[0];
				thisButton.remove();
				let buttonDiv = document.getElementById("button-group");
				if (document.getElementById("knowledge-input") === null) {
					let inputE = document.createElement("input");
					let submitKnowledgeBtn = document.createElement("button");
					submitKnowledgeBtn.textContent = "Enter Knowledge";
					submitKnowledgeBtn.addEventListener("click", function () {
						if (/\w\W\w/.test(inputE.value)) {
							changeScene(rooms.passedKnowledgeTest);
						} else {
							changeScene(rooms.failedKnowledgeTest);
						}
						submitKnowledgeBtn.remove();
						inputE.remove();
					});
					inputE.id = "knowledge-input";
					buttonDiv.appendChild(inputE);
					buttonDiv.appendChild(submitKnowledgeBtn);
				}
			}]
		}
    },
	passedKnowledgeTest: {
		title: "Knowledge Accepted",
		text: "As a reward for your valuable contribution, you have been made Monarch.",
		pStatus: "Feeling regal",
		branches: {
			end: [
			"The end.",
			() => {
			  showSummary("Lose - System Wiped");
			}
		  ],
		},
	},
	failedKnowledgeTest: {
		title: "Invalid Knowledge",
		text: "Despite your efforts, your knowledge was not accepted. The book snaps shut, devouring you.",
		pStatus: "Eaten.",
		branches: {
			b: [ "The end.",
			() => {
			  showSummary("Lose - Consumed by the Gnosticator");
			}
		  ],
		}
	},
	martimeWanderers: {
		title: "The Circle of Maritime Wanderers",
		text: "Welcome! As a reward for your mercy, we have extended an invitation to you. Will you join our society?",
		pStatus: "Feeling appreciated, for once.",
		branches: {
			join: ["Join the circle", function () {
				collectShard("Maritime Shard");
			}],
			dontJont: ["Refuse", function () {
				if (player.inventory.contains(sword)) { //TODO: implement
                    changeScene({text: "you don't have a sword"});
                }
			}]
		}
	},
	qmStart: {
		title: "",
		text: "",
		pStatus: "",
		branches: {
		},
	},

	skullStart: {
    	title: "The Dark Hallway",
		imgUrl: "img/dark-hallway.png",
        hoverText: "Shadows stretch across the damp stone dungeon hallway.",
    	text: "You find yourself in a dark hallway. Shadows stretch along the damp stone walls, and a faint, rhythmic throbbing echoes from somewhere ahead.",
    	pStatus: "Uneasy",
    	sanityChange: -5,
		sound: "audio/creak.mp3", 
    	branches: {
      	keepWalking: [
        	"Keep walking",
        () => changeScene(rooms.skullWalk)
      ],
      	turnAround: [
        	"Turn around",
        () => changeScene(rooms.skullTurn)
      ]
    }
  },
  skullTurn: {
    title: "Dead End",
    text: "You turn around only to find a dead end. Solid stone blocks the path you just walked through—there is nowhere to go but forward.",
    pStatus: "Trapped",
    sanityChange: -5,
    branches: {
      goBack: [
        "Go back",
        () => changeScene(rooms.skullStart)
      ]
    }
  },
  skullWalk: {
    title: "The Bone Relic",
	imgUrl: "img/glowing-skull.png",
    hoverText: "A pale light glows from the sockets of an ancient skull.",
    text: "You spot a skull lying on the ground in the middle of the corridor. Its empty sockets faintly glow with a pale, unnatural light.",
    pStatus: "Cautious",
    sanityChange: -5,
    branches: {
      pickUp: [
        "Pick up the skull",
        () => changeScene(rooms.skullPickUp)
      ],
      leaveAlone: [
        "Leave it alone",
        () => changeScene(rooms.skullLeave)
      ]
    }
  },
  skullLeave: {
    title: "Shifting Shadows",
    text: "You continue down the hallway, leaving the skull behind. Suddenly, the shadows lengthen and begin closing in around you.",
    pStatus: "Panicked",
    sanityChange: -10,
    branches: {
      runBack: [
        "Run back",
        () => changeScene(rooms.backToChamber)
      ]
    }
  },
  skullPickUp: {
    title: "Whispers in the Dark",
    text: "As your hands touch the cold bone, you hear voices whispering from inside the skull. They seem to be calling out to you.",
    pStatus: "Spooked",
    sanityChange: -10,
    branches: {
      listenClosely: [
        "Listen closely",
        () => changeScene(rooms.skullListen)
      ],
      ignoreVoices: [
        "Ignore the voices",
        () => changeScene(rooms.skullIgnore)
      ]
    }
  },
  skullIgnore: {
    title: "A Sudden Chill",
    text: "You try to block out the murmurs and feel a sudden, freezing chill run down your spine as the whispers fade into static.",
    pStatus: "Shivering",
    sanityChange: -10,
    branches: {
      keepWalking: [
        "Keep walking",
        () => changeScene(rooms.skullWalk)
      ]
    }
  },
  skullListen: {
    title: "The Hidden Door",
	imgUrl: "img/closed-door.png",
    hoverText: "A heavy stone dungeon door etched seamlessly into the wall.",
    text: "You focus on the faint murmurs. The voices guide you to a hidden door etched seamlessly into the stone wall, pulsing with energy.",
    pStatus: "Intrigued",
    sanityChange: -5,
	sound: "audio/whispers.mp3",
    branches: {
      enterDoor: [
        "Enter the door",
        () => {
		  playSound("audio/whispers.mp3");
          collectShard("Skull Shard");
          changeScene(rooms.skullDoor);
        }
      ]
    }
  },
  skullDoor: {
    title: "Shard Acquired",
	imgUrl: "img/open-door.png",
    hoverText: "The dungeon door swings open, revealing a glowing green crystal shard.",
    text: "As you step through the hidden door, a jagged Skull Shard materializes in your hand before the room dissolves back into the main chamber.",
    pStatus: "Empowered",
    sanityChange: 10,
    branches: {
      returnChamber: [
        "Step into the chamber",
        () => {
          updateSymbols("skull");
          changeScene(rooms.backToChamber);
        }
      ]
    }
  },
	spiralStart: {
		title: "The Endless Hallway",
		text: "You ran. And ran. And ran. The jagged, damp stones never changed. Wait, what was that? You retrace your steps, not sure if you even saw anything. Maybe that's for the best, you think, just before a stone in the center of your field of vision... flickers?",
		pStatus: "Sweaty",
		branches: {
			inspect: ["Inspect the strange phenomenon", () => {changeScene(rooms.spiralInspect);}],
			keepRunning: ["Keep running.", function () {
				updateSymbols("spiral");
				changeScene(rooms.backToChamber);
			}],
		},
	},
	backToChamber: {
		title: "Back to Where It All Began",
		text: "You find yourself back in the strange room with the symbols on the walls. The only difference is now, you have one fewer from which to choose.",
		pStatus: "Exasperated",
		branches: {
			...symbols,
		},
	},
	spiralInspect: {
		title: "Admin Terminal Unlocked",
		text: "The odd sensation was indescribable. One moment you were feeling the jagged contours of the flickering wall, and the next your vision we engulfed by rapidly alternating blacks and white that were too pure to fit in your memory.",
		pStatus: "Dazed",
		branches: {
			terminal: ["Investigate the floating terminal interface", 
				() => changeScene(rooms.spiralTerm)]
		},
	},
	spiralTerm: {
		title: "ada@timebunker:$",
		text: "The disembodied terminal interface hovers in front of you. Characters appear, randomly at first, but soon you realize you can control them. Whatever you think appears, and you can run your commands by blinking. Which command do you run?",
		pStatus: "Wishing whoever maintained this terminal had installed tldr",
		branches: {
			readLogs: ["cat /var/log/*", () => {
				collectShard("Spiral Shard");
				changeScene(rooms.spiralReadLogs);
			}],
			enterRoot: ["su root", () => {
				collectShard("Spiral Shard");
				changeScene(rooms.spiralEnterRoot);
			}]
		}
	},
	spiralEnterRoot: {
		title: "su root *************",
		text: "Hello, Kevin. Welcome back. Reality reset complete. Please mind your hands while the portal opens.",
		pStatus: "Judging interdimensional OpSec",
		branches: {
			enterPortal: ["Enter the portal", () => {
				changeScene(rooms.spiralPortal);
			}],
			deleteDemiurge: ["Run `rm demiurge.exe` as root", () => {
				changeScene(rooms.spiralDelete);
			}]
		}
	},
  spiralReadLogs: {
    	title: "ERROR!",
   	 	text: "You were never the player. System wiped.",
    	pStatus: "Deallocated",
    	branches: {
      	b: [
        "The end.",
        () => {
          showSummary("Lose - System Wiped");
        }
      ],
    }
  },
	spiralPortal: {
 		title: "Everything Changed But Nothing Is Different",
    	text: "You come out of the portal back into your room. Demiurge.exe is gone. There's a note taped to your monitor in eerily perfect hand writing. It reads: 'gg. Touch some grass for me.'",
    	pStatus: "Derealized",
    	branches: {
      	stats: [
        "Show stats",
        () => {
          showSummary("Win - Escaped the Simulation");
        }
      ]
    }
  },
	spiralDelete: {
		title: "CRITICAL ERROR!",
// TODO: Do that thing where you have all the overlapping unicodes to garble the text
		text: "REBOOTING SIMULATION",
		pStatus: "<Player not found>",
		branches: {
			loop: ["OK", () => {
				updateSymbols("spiral");
				changeScene(rooms.backToChamber);
			}]
		}
	},
    // Delete this maybe.
    youDied: {
        title: "You Died!",
        text: "It was a good try, but I'm sorry you have so little to show for it.",
        pStatus: "Dead",
        branches: {
        }
    },
}
