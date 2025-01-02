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

	for (let x = 1; x < 139; x++) {
		for (let y = 1; y < 139; y++) {
			let legOne = false;
			let legTwo = false;
			if (charsArr[x][y] === "A") {
				if (
					(charsArr[x + 1][y - 1] === "M" &&
						charsArr[x - 1][y + 1] === "S") ||
					(charsArr[x + 1][y - 1] === "S" &&
						charsArr[x - 1][y + 1] === "M")
				) {
					legOne = true;
				}

				if (
					(charsArr[x - 1][y - 1] === "M" &&
						charsArr[x + 1][y + 1] === "S") ||
					(charsArr[x - 1][y - 1] === "S" &&
						charsArr[x + 1][y + 1] === "M")
				) {
					legTwo = true;
				}
			}
			if (legOne && legTwo) {
				answer++;
				console.log(x + 1, y + 1);
			}
		}
	}
	return answer;
}

function findAround(lettterIndex) {}
