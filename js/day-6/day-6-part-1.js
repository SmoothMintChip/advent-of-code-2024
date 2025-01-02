const map = [];

fetch("day-6-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");
		for (const line of lines) {
			charsInLine = line.split("");
			map.push(charsInLine);
		}
		// console.log(map);

		let arrows = "^>v<";
		let dirs = ["up", "right", "down", "left"];

		let xGuardIndex = 0;
		let yGuardIndex = 0;
		let guardDir = "";
		let mapLines = [];
		let lineNum = 0;
		let ind = 0;

		for (let y = 0; y < map.length; y++) {
			// loops over the whole 2D array
			for (let x = 0; x < map[y].length; x++) {
				// loops over the current line in the array
				mapLines.push(map[y]);
				if (map[y][x] !== "." && map[y][x] !== "#") {
					// checks if the current character is an ^
					lineNum = map.indexOf(map[y]);
					for (let p = 0; p < arrows.length; p++) {
						// sets vars
						if (map[y][x] === arrows[p]) {
							guardDir = dirs[p];
							ind = p;
							xGuardIndex = x;
							yGuardIndex = y;
							break;
						}
					}
				}
			}
		}

		let counter = 0;

		while (
			xGuardIndex > 0 &&
			xGuardIndex < 130 &&
			yGuardIndex > 0 &&
			yGuardIndex < 129
			// counter < 2000
		) {
			counter++;
			let hash = false;
			if (guardDir === "up") {
				// console.log("up");
				if (map[yGuardIndex - 1][xGuardIndex] !== "#") {
					map[yGuardIndex - 1][xGuardIndex] = "^";
					map[yGuardIndex][xGuardIndex] = "X";
					yGuardIndex -= 1;
					// console.log("y guard", yGuardIndex);
				} else {
					hash = true;
				}
			} else if (guardDir === "right") {
				// console.log("right");
				if (map[yGuardIndex][xGuardIndex + 1] !== "#") {
					map[yGuardIndex][xGuardIndex + 1] = ">";
					map[yGuardIndex][xGuardIndex] = "X";
					xGuardIndex += 1;
					// console.log("x guard", xGuardIndex);
				} else {
					hash = true;
				}
			} else if (guardDir === "down") {
				// console.log("down");
				if (map[yGuardIndex + 1][xGuardIndex] !== "#") {
					map[yGuardIndex + 1][xGuardIndex] = "v";
					map[yGuardIndex][xGuardIndex] = "X";
					yGuardIndex += 1;
					// console.log("y guard", yGuardIndex);
				} else {
					hash = true;
				}
			} else if (guardDir === "left") {
				// console.log("left");
				if (map[yGuardIndex][xGuardIndex - 1] !== "#") {
					map[yGuardIndex][xGuardIndex - 1] = "<";
					map[yGuardIndex][xGuardIndex] = "X";
					xGuardIndex -= 1;
					// console.log("x guard", xGuardIndex);
				} else {
					hash = true;
				}
			}
			if (hash) {
				ind = ind === 3 ? 0 : ind + 1;
				guardDir = dirs[ind];
				// console.log("changed hash", guardDir);
			}
		}
		map[xGuardIndex][yGuardIndex] = "X";

		let sum = 0;
		let flattened = map.flat();
		for (let i = 0; i < flattened.length; i++) {
			if (flattened[i] === "X") {
				sum++;
			}
		}
		console.log(sum);
	});
