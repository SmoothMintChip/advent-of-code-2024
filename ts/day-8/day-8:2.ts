const path = "day-8-data.txt";
const file = Bun.file(path);
const input = await file.text();

console.clear();

console.log(input);

const lines = input.split("\n");
const data: string[][] = [];
for (const line of lines) {
	data.push(line.split(""));
}

let char = "";

let cords: number[] = [];
let stepOne = true;
let doNotDo: string[] = [];
let answer = 0;
let antinodes = [];

for (let y = 0; y < data.length; y++) {
	for (let x = 0; x < data[y].length; x++) {
		if (data[y][x] !== ".") {
			char = data[y][x];
			console.log("found start", char, y, x);
			let currentLine = true;
			for (let searchY = y; searchY < data.length; searchY++) {
				let startX;
				if (currentLine) {
					startX = x + 1;
				} else {
					startX = 0;
				}
				for (
					let searchX = startX;
					searchX < data[searchY].length;
					searchX++
				) {
					if (data[searchY][searchX] === char) {
						console.log("found new match", searchY, searchX);
						antinodes.push([searchY, searchX], [y, x]);
						// calc antinodes
						let diffX = searchX - x;
						let diffY = searchY - y;
						let pointY = y - diffY;
						let pointX = x - diffX;
						while (
							pointX >= 0 &&
							pointX < data[y].length &&
							pointY >= 0 &&
							pointY < data.length
						) {
							antinodes.push(
								[pointY, pointX],
								[searchY, searchX],
								[y, x]
							);
							console.log(
								"found upper anitnode ----------------------------",
								pointY,
								pointX
							);
							pointY -= diffY;
							pointX -= diffX;
						}
						pointY = searchY + diffY;
						pointX = searchX + diffX;
						while (
							pointX >= 0 &&
							pointX < data[y].length &&
							pointY >= 0 &&
							pointY < data.length
						) {
							antinodes.push(
								[pointY, pointX],
								[searchY, searchX],
								[y, x]
							);
							console.log(
								"found lower anitnode ---------------------------",
								pointY,
								pointX
							);
							pointY += diffY;
							pointX += diffX;
						}
					}
				}
				currentLine = false;
			}
		}
	}

	console.log(antinodes);
	console.log(countUnique(antinodes), "GRAND TOTAL");

	function countUnique(arr: number[][]): number {
		const uniqueSet = new Set(arr.map((subArr) => subArr.toString()));
		return uniqueSet.size;
	}
}
