let map = [];

fetch("day-6-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");
		for (const line of lines) {
			charsInLine = line.split("");
			console.log(charsInLine, "chars");
			map.push(charsInLine);
			// console.log("mapORIG", map);
		}
		// console.log(map, "original");

		let arrows = "^>v<";
		let dirs = ["up", "right", "down", "left"];

		let xGuardIndex = 0;
		let yGuardIndex = 0;
		let startingX = 0;
		let startingY = 0;
		let startingDir = "";
		let startingGDir = "";
		let startingInd = 0;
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
							startingInd = ind;
							xGuardIndex = x;
							yGuardIndex = y;
							startingX = x;
							startingY = y;
							startingDir = arrows[p];
							startingGDir = dirs[p];
							break;
						}
					}
				}
			}
		}
		let loopCounter = 0;
		let stepCount = 0;

		// generatePath();
		// console.log(map);
		console.log(map, "map1");

		generatePath();
		xGuardIndex = startingX;
		yGuardIndex = startingY;
		guardDir = startingGDir;
		ind = startingInd;

		map[startingY][startingX] = startingDir;
		console.log(map, "map");
		let originalPath = [];
		originalPath = map;
		console.log(originalPath, "orig");

		for (let y = 0; y < map.length; y++) {
			for (let x = 0; x < map[y].length; x++) {
				if (map[y][x] === "X") {
					debugger;
					map[y][x] = "#";
					console.log(x + 1, y + 1);
					console.log(map);
					console.log(map[y][x]);
					let loop = false;
					if (generatePath()) {
						loop = true;
					}

					console.log("loop", loop);
					if (loop) {
						loopCounter++;
					}
					map = originalPath;
					console.log(originalPath, "reset map");
				}
			}
		}
		console.log(stepCount, loopCounter);

		function generatePath() {
			// debugger;
			let pathLoop = false;
			while (
				xGuardIndex > 0 &&
				xGuardIndex < map[0].length - 1 &&
				yGuardIndex > 0 &&
				yGuardIndex < map.length - 1 &&
				stepCount <= 10000
			) {
				let hash = false;

				if (guardDir === "up") {
					// console.log("up");
					if (map[yGuardIndex - 1][xGuardIndex] !== "#") {
						map[yGuardIndex - 1][xGuardIndex] = "^";
						map[yGuardIndex][xGuardIndex] = "X";
						stepCount++;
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
						stepCount++;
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
						stepCount++;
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
						stepCount++;
						xGuardIndex -= 1;
						// console.log("x guard", xGuardIndex);
					} else {
						hash = true;
					}
				}
				// debugger;
				if (hash) {
					ind = ind === 3 ? 0 : ind + 1;
					guardDir = dirs[ind];
					// console.log("changed hash", guardDir);
				}
				if (
					xGuardIndex === 0 ||
					xGuardIndex === map[0].length - 1 ||
					yGuardIndex === 0 ||
					yGuardIndex === map.length - 1
				) {
					// debugger;
					pathLoop = false;
					console.log("pathLoop false", pathLoop);
					map[yGuardIndex][xGuardIndex] = ".";
					return pathLoop;
				}
				if (stepCount >= 10000) {
					// debugger;
					pathLoop = true;
					console.log("pathLoop true", pathLoop);
					return pathLoop;
				}
			}
			console.log("Path loop at end", pathLoop);
		}
	});
