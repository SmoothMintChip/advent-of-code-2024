const leftNums = [];
const rightNums = [];
let answer = 0;
let answer2 = 0;

fetch("day-1-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");

		lines.forEach((line, index, lines) => {
			const [left, right] = line.trim().split(/\s+/);
			leftNums.push(parseInt(left));
			rightNums.push(parseInt(right));
			if (index === lines.length - 1) {
				answer = findDifference();
				answer2 = findSimilarity();
				console.log(answer2);
			}
		});
	})
	.catch((err) => console.log("Error loading file: ", err));

function findDifference() {
	let diff = 0;
	leftNums.sort((a, b) => a - b);
	rightNums.sort((a, b) => a - b);

	for (let i = 0; i < leftNums.length; i++) {
		const num1 = leftNums[i];
		const num2 = rightNums[i];

		if (num1 >= num2) {
			diff += num1 - num2;
		} else if (num2 > num1) {
			diff += num2 - num1;
		}
	}
	return diff;
}

function findSimilarity() {
	let similarity = 0;
	for (let i = 0; i < leftNums.length; i++) {
		console.log("hi");
		const count = rightNums.filter((item) => item === leftNums[i]).length;
		similarity += leftNums[i] * count;
	}
	return similarity;
}
