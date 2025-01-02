fetch("day-4-data.txt")
	.then((response) => response.text())
	.then((data) => {
		console.log(findXMAS(data));
	});

function findXMAS(data) {
	let answer = 0;
	const lines = data.split("\n");
	charsArr = [];
	lines.forEach((line) => {
		charsArr.push(line.split(""));
	});
	console.log(charsArr[0][0]);
	// console.log(charsArr[200][200]);

	for (let x = 0; x < 140; x++) {
		for (let y = 0; y < 140; y++) {
			if (charsArr[x][y] === "X") {
				// console.log(charsArr[x][y], x, y);
				// Down
				if (y <= 136 && charsArr[x][y + 1] === "M") {
					if (
						charsArr[x][y + 2] === "A" &&
						charsArr[x][y + 3] === "S"
					) {
						console.log("Found Right", x, y);
						answer += 1;
					}
				}
				// Up
				if (y >= 3 && charsArr[x][y - 1] === "M") {
					if (
						charsArr[x][y - 2] === "A" &&
						charsArr[x][y - 3] === "S"
					) {
						console.log("Found Left", x, y);
						answer += 1;
					}
				}
				// Left
				if (x >= 3 && charsArr[x - 1][y] === "M") {
					if (
						charsArr[x - 2][y] === "A" &&
						charsArr[x - 3][y] === "S"
					) {
						console.log("Found Up", x, y);
						answer += 1;
					}
				}
				// Right
				if (x <= 136 && charsArr[x + 1][y] === "M") {
					if (
						charsArr[x + 2][y] === "A" &&
						charsArr[x + 3][y] === "S"
					) {
						console.log("Found Down", x, y);
						answer += 1;
					}
				}
				// Down-left
				if (x >= 3 && y <= 136 && charsArr[x - 1][y + 1] === "M") {
					if (
						charsArr[x - 2][y + 2] === "A" &&
						charsArr[x - 3][y + 3] === "S"
					) {
						console.log("Found Up-right", x, y);
						answer += 1;
					}
				}
				// Up-left
				if (x >= 3 && y >= 3 && charsArr[x - 1][y - 1] === "M") {
					if (
						charsArr[x - 2][y - 2] === "A" &&
						charsArr[x - 3][y - 3] === "S"
					) {
						console.log("Found Up-left", x, y);
						answer += 1;
					}
				}
				// Up-right
				if (x <= 136 && y >= 3 && charsArr[x + 1][y - 1] === "M") {
					if (
						charsArr[x + 2][y - 2] === "A" &&
						charsArr[x + 3][y - 3] === "S"
					) {
						console.log("Found Down-left", x, y);
						answer += 1;
					}
				}
				// Down-right
				if (x <= 136 && y <= 136 && charsArr[x + 1][y + 1] === "M") {
					if (
						charsArr[x + 2][y + 2] === "A" &&
						charsArr[x + 3][y + 3] === "S"
					) {
						console.log("Found Down-right", x, y);
						answer += 1;
					}
				}
			}
		}
	}
	return answer;
}

function findAround(lettterIndex) {}
