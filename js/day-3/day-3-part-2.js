let answer = 0;
let data3 = "";
let regex = /do\(\)|don't\(\)/g;
let matchRegex = /do\([^)]*\).*?don't\([^)]*\)/g;
let enabled = true;
const indexes = [];

fetch("day-3-data.txt")
	.then((response) => response.text())
	.then((data) => {
		data3 = data;
		const lines = data.split("\n");
		let hasDoed = false;
		let doo = false;
		let dont = false;
		for (let i = 0; i < data.length; i++) {
			const sub = data.slice(i, i + 7);
			const shortSub = data.slice(i, i + 4);
			if (doo) {
				indexes.push(i);
			}

			if (sub === "don't()") {
				dont = false;
				doo = false;
			} else if (shortSub === "do()" || !hasDoed) {
				doo = true;
				dont = false;

				hasDoed = true;
				indexes.push(i);
			}
		}
		answer += findMul(data);
		console.log(answer);
		console.log(indexes);
	});

function findMul(lines) {
	// Finds mul(some nums) and then puts them in an array
	const numbersInMulParentheses = [...lines.matchAll(/mul\(([\d,]+)\)/g)];

	const parsedNumbers = numbersInMulParentheses.map((match) => {
		const group = match[1];
		const index = match.index;

		const numbers = group.split(",").map(Number);
		numbers.push(index);
		return numbers;
	});

	console.log(numbersInMulParentheses, parsedNumbers);

	let sum = 0;
	for ([num1, num2, ind] of parsedNumbers) {
		if (indexes.includes(ind)) {
			let d = num1 * num2;
			sum += d;
		} else {
			console.log("bruh");
		}
	}
	return sum;
}
