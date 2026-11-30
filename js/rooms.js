let collectedShards = [];

function collectShard(shardName) {
  if (!collectedShards.includes(shardName)) {
    collectedShards.push(shardName);
  }
}
function showSummary(outcome) {
  const shardCount = collectedShards.length;
  const shardList = shardCount > 0 ? collectedShards.join(", ") : "None";

  rooms.summary.pStatus = outcome;
  rooms.summary.text = `Outcome: ${outcome} | Shards Collected (${shardCount}/4): ${shardList}`;
  changeScene(rooms.summary);
}


let symbols = {
			eye: ["Glowing eye",
				() => changeScene(rooms.eyeStart)
			],
			questionMark: ["Shimmering question mark",
				() => changeScene(rooms.qmStart)
			],
			skull: ["Throbbing Skull",
				() => changeScene(rooms.skullStart)
			],
			spiral: ["Spinning spiral",
				() => changeScene(rooms.spiralStart)
			],
	
}

const rooms = {
	summary: {
		title: "Summary here",
		text: "Player stats",
		pStatus: "Win/Lose",
		branches: {}
	},
	title: {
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
			yes: ["Yes", enterChamber],
			no: ["No", computerExplodes]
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
	n0: {
		title: "Did you think this was a game?",
		text: "Your computer exploded, leaving nothing but charred walls and an unpleasant aroma.",
		pStatus: "Crispy",
		branches: {
			gameOver:
				["Start Over", () => {
					changeScene(rooms.title);
					setTimeout(changeScene, 3000, rooms[0]);
					}
				]
		}
	},
	eyeStart: {
		title: "",
		text: "",
		pStatus: "",
		branches: {
		},
	},
	qmStart: {
		title: "",
		text: "",
		pStatus: "",
		branches: {
		},
	},
	skullStart: {
		title: "",
		text: "",
		pStatus: "",
		branches: {
		},
	},
	spiralStart: {
		title: "The Endless Hallway",
		text: "You ran. And ran. And ran. The jagged, damp stones never changed. Wait, what was that? You retrace your steps, not sure if you even saw anything. Maybe that's for the best, you think, just before a stone in the center of your field of vision... flickers?",
		pStatus: "Sweaty",
		branches: {
			inspect: ["Inspect the strange phenomenon", () => {changeScene(rooms.spiralInspect);}],
			keepRunning: ["Keep running.", () => {
				updateSymbols("spiral");
			}],
		},
	},
	backToChamber: {
		title: "Back to Where It All Began",
		text: "You find yourself back in the strange room with the symbols on the walls. The only difference is now, you have one fewer from which to choose.",
		pStatus: "Exasperated",
		// TODO: Figure out how to alter # of symbols.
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
	}
}

