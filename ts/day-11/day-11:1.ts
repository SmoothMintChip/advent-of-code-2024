console.clear();

const path = "day-11-data.txt";
const file = Bun.file(path);
let data = (await file.text()).split(" ");

let newData: string[] = [];
console.log(data);
for (let blink = 0; blink < 25; blink++) {
	for (let i = 0; i < data.length; i++) {
		if (data[i] === "0") {
			newData.push("1");
		} else if (data[i].length % 2 === 0) {
			let num = data[i].length / 2;
			// console.log(num);
			const one = data[i].slice(0, num);
			const two = data[i].slice(num);

			newData.push(String(Number(one)), String(Number(two)));
		} else {
			newData.push(String(Number(data[i]) * 2024));
		}
	}
	// console.log(newData);
	data = newData;
	newData = [];
	console.log("blink number: ", blink);
	console.log("length", data.length);
}
// console.log(data);
console.log(data.length, "GRAND TOTAL");
// console.log(removeTrailingZeros(000);

function removeTrailingZeros(num: number): number {
	return parseInt(num.toString().replace(/0+$/, "0"), 10);
}
