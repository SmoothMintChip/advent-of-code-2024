// console.log("DKFJKSDLJ");
let map: string[][] = [];

let path = "day-6-data.txt";
let file = Bun.file(path);
let data = await file.text();

const lines = data.split("\n");
for (const line of lines) {
	let charsInLine = line.split("");
	// console.log(charsInLine, "chars");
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

// generatePath();
// console.log(map);
// map.forEach((row) => console.log(row.join(" "), "map1"));
generatePath();
xGuardIndex = startingX;
yGuardIndex = startingY;
guardDir = startingGDir;
ind = startingInd;

map[startingY][startingX] = startingDir;
// map.forEach((row) => console.log(row.join(" "), "map1"));
let originalPath = [];
originalPath = map;
// console.log(originalPath, "orig");

for (let y = 0; y < map.length; y++) {
	for (let x = 0; x < map[y].length; x++) {
		if (map[y][x] === "X") {
			map[y][x] = "#";
			// map.forEach((row) => console.log(row.join(" ")));
			// console.log(map[y][x]);
			let loop = false;
			if (generatePath()) {
				// console.log("LOOP");
				loop = true;
			}

			// console.log("loop", loop);
			if (loop) {
				loopCounter++;
			}
			map[y][x] = "X";
			xGuardIndex = startingX;
			yGuardIndex = startingY;
			guardDir = startingGDir;
			ind = startingInd;
		}
	}
}
console.log(loopCounter);

function generatePath() {
	let pathLoop = false;
	let stepCount = 0;
	while (
		xGuardIndex > 0 &&
		xGuardIndex < map[0].length - 1 &&
		yGuardIndex > 0 &&
		yGuardIndex < map.length - 1
	) {
		stepCount++;
		// console.log(stepCount, "step");
		let hash = false;

		// console.log("HUH");
		if (guardDir === "up") {
			// console.log("WAHAT");
			if (map[yGuardIndex - 1][xGuardIndex] !== "#") {
				map[yGuardIndex - 1][xGuardIndex] = "^";
				yGuardIndex -= 1;
			} else {
				hash = true;
			}
		} else if (guardDir === "right") {
			if (map[yGuardIndex][xGuardIndex + 1] !== "#") {
				map[yGuardIndex][xGuardIndex + 1] = ">";
				xGuardIndex += 1;
			} else {
				hash = true;
			}
		} else if (guardDir === "down") {
			if (map[yGuardIndex + 1][xGuardIndex] !== "#") {
				map[yGuardIndex + 1][xGuardIndex] = "v";
				yGuardIndex += 1;
			} else {
				hash = true;
			}
		} else if (guardDir === "left") {
			if (map[yGuardIndex][xGuardIndex - 1] !== "#") {
				map[yGuardIndex][xGuardIndex - 1] = "<";
				xGuardIndex -= 1;
			} else {
				hash = true;
			}
		}
		if (hash) {
			ind = ind === 3 ? 0 : ind + 1;
			guardDir = dirs[ind];
		} else {
			map[yGuardIndex][xGuardIndex] = "X";
		}
		if (
			xGuardIndex === 0 ||
			xGuardIndex === map[0].length - 1 ||
			yGuardIndex === 0 ||
			yGuardIndex === map.length - 1
		) {
			pathLoop = false;
			// console.log("pathLoop false", pathLoop);
			map[yGuardIndex][xGuardIndex] = "X";
			return pathLoop;
		} else if (stepCount >= 7000) {
			pathLoop = true;
			// console.log("pathLoop true", pathLoop);
			return pathLoop;
		}
	}
	// console.log("Path loop at end", pathLoop);
}
