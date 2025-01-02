let input = [];
let sum = 0;

fetch("day-2-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");
		input = lines;
		console.log(input);
		let recheckSum = 0;
		lines.forEach((line) => {
			const nums = toNums(line.split(" "));
			if (calcSafeness(nums)) {
				sum++;
				console.log("good");
			} else if (recheck(nums)) {
				sum++;
			}
		});
		console.log(sum, recheckSum);
	})
	.catch((err) => console.log("Error loading file: ", err));

function calcSafeness(fLine) {
	let orginDir = false;
	let currentDir = false;

	for (let i = 0; i < fLine.length - 1; i++) {
		if (fLine[i] === fLine[i + 1]) {
			return false;
		}
		if (fLine[i] < fLine[i + 1]) {
			if (i === 0) {
				orginDir = true;
			}
			currentDir = true;
			// console.log(currentDir);
		} else {
			if (i === 0) {
				orginDir = false;
			}
			currentDir = false;
			// console.log(currentDir);
		}
		if (currentDir === orginDir) {
			if (Math.abs(fLine[i + 1] - fLine[i]) <= 3) {
				continue;
			} else {
				return false;
			}
		} else {
			return false;
		}
	}
	return true;
}

function recheck(rLine) {
	console.log("re-checking");
	for (let i = 0; i < rLine.length; i++) {
		const newLine = rLine.filter((_, index) => index !== i);
		if (calcSafeness(newLine)) {
			return true;
		}
	}
	return false;
}

function toNums(arr) {
	const newArr = [];
	for (let i = 0; i < arr.length; i++) {
		newArr.push(Number(arr[i]));
	}
	return newArr;
}
