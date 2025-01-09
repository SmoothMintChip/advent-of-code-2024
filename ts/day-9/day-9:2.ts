const path = "day-9-data.txt";
const file = Bun.file(path);
const data = await file.text();

console.clear();

let block = true;
const files: string[] = [];
const space: string[] = [];

const blocks: string[] = [];
let numbers: string[][] = [];

for (let i = 0; i < data.length; i++) {
	if (block) {
		// console.log(data[i]);
		files.push(data[i]);
		// console.log("blocks", blocks);
		block = false;
		continue;
	}
	if (!block) {
		// console.log(data[i]);
		space.push(data[i]);
		// console.log("space", space);
		block = true;
		continue;
	}
}
let bigArr: string[][] = [];
let flattened = bigArr.flat();
let id = 0;

makeFilesAndSpace();

// console.log(bigArr, "bigArr");

modifyBigStr();

// console.log(bigArr, "BIG");
console.log(calcCheckSum(), "answer");

function modifyBigStr() {
	// console.log(bigArr);
	let count = 0;
	for (let e = numbers.length - 1; e > 0; e--) {
		let index = 0;
		let diff = 0;
		// console.log("cool", numbers[e][0]);
		for (let u = bigArr.length - 1; u >= 0; u--) {
			if (bigArr[u] === numbers[e]) {
				flattened = bigArr.flat();
				// console.log("number", bigArr[u]);
				for (let z = 0; z < bigArr.length && z < u; z++) {
					if (
						bigArr[z].every((item) => item === ".") &&
						bigArr[u].length <= bigArr[z].length
					) {
						diff = bigArr[z].length - bigArr[u].length;
						for (let t = 0; t < bigArr[u].length; t++) {
							bigArr[z][t] = bigArr[u][t];
							bigArr[u][t] = ".";
							// console.log(flattened.join(""));
							index = z;
						}
						break;
					}
				}
				break;
			}
		}
		if (diff) {
			bigArr = moveDots(index);
		}
		concatDots();
		// console.log(bigArr, index);
	}
}

function moveDots(z: number) {
	let newArr = bigArr;
	let innerArr = newArr[z];
	// console.log(innerArr, "inner");

	let dots = innerArr.filter((item) => item === ".");
	let withoutDots = innerArr.filter((item) => item !== ".");

	newArr[z] = withoutDots;

	let arr = newArr.slice(0, z + 1);
	// console.log(arr, "arr");
	arr.push(dots);
	let slice = newArr.slice(z + 1, newArr.length);
	newArr = arr.concat(slice);
	return newArr;
}

function concatDots() {
	let result = bigArr;
	let subtract = 0;
	for (let i = 0; i < bigArr.length - 1; i++) {
		if (
			bigArr[i].every((item) => item === ".") &&
			bigArr[i + 1].every((item) => item === ".")
		) {
			// console.log(result.length, "before concatenated");
			result[i] = result[i].concat(result[i + 1]);
			result.splice(i + 1, 1);
			// console.log(result.length, "after concatenated");
			// console.log(result, "result");
			subtract++;
		}
	}
	bigArr = result;
	// if (dotGroup.length > 0) {
	// 	result.push(dotGroup);
	// }
}

function makeFilesAndSpace() {
	for (let y = 0; y < files.length; y++) {
		let nums = [];
		let dots = [];
		for (let e = 0; e < Number(files[y]); e++) {
			nums.push(String(id));
		}
		numbers.push(nums);
		for (let t = 0; t < Number(space[y]); t++) {
			dots.push(".");
		}
		if (nums.length > 0) {
			bigArr.push(nums);
		}
		if (dots.length > 0) {
			bigArr.push(dots);
		}
		id += 1;
	}
}
// console.log(numbers, "numbers");

function calcCheckSum() {
	let sum = 0;
	flattened = bigArr.flat();
	// console.log(flattened.join(""));
	// console.log(flattened, "flat boy");

	for (let c = 0; c < flattened.length; c++) {
		if (flattened[c] !== ".") {
			sum += Number(flattened[c]) * c;
		}
	}
	return sum;
}
