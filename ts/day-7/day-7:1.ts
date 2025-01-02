const path = "day-7-data.txt";
const file = Bun.file(path);
const data = await file.text();

const lines = data.split("\n");
let answer = 0;

lines.forEach((line, index) => {
	let [bigNum, num2] = line.split(": ");
	let numBig = Number(bigNum);
	const strFacts = num2.split(" ");
	const numFacts = strFacts.map(Number);
	// console.log(numBig, numFacts);
	answer += processFacts(numBig, numFacts, index);
});
console.log(answer, "GRAND TOTAL");

function processFacts(answer: number, facts: number[], lineNum: number) {
	const possOps = facts.length - 1;
	let sum = 0;
	for (let cur = 0; cur < 2 ** possOps; cur++) {
		const opsMap = cur.toString(2).padStart(possOps, "0");
		// console.log(possOps);
		// console.log(opsMap);
		let total = facts[0];
		for (let i = 0; i < possOps; i++) {
			if (opsMap[i] === "1") {
				total += facts[i + 1];
				// console.log("adding");
			} else {
				total *= facts[i + 1];
				// console.log("multiplying");
			}
		}
		// console.log(total, "total");
		if (total === answer) {
			sum += answer;
			// console.log(sum);
			break;
		}
	}
	console.log(sum, "sum");
	return sum;
}
