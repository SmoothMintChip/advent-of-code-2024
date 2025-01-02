let answer = 0;

fetch("day-3-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");
		lines.forEach((line, index) => {
			answer += findMul(line);

			if ((index = lines.length)) {
				console.log(index);
				console.log(answer);
			}
		});
	});

function findMul(mulLine) {
	console.log(mulLine);
	const numbersInMulParentheses = [
		...mulLine.matchAll(/mul\(([\d,]+)\)/g),
	].map((match) => match[1]);

	const parsedNumbers = numbersInMulParentheses.map((group) =>
		group.split(",").map(Number)
	);

	console.log(numbersInMulParentheses, parsedNumbers);

	let sum = 0;
	for ([num1, num2] of parsedNumbers) {
		console.log(num1, num2);
		let d = num1 * num2;
		sum += d;
	}
	console.log(sum);
	return sum;
}
