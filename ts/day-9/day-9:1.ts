const path = "day-9-data.txt";
const file = Bun.file(path);
const data = await file.text();

let block = true;
const files: string[] = [];
const space: string[] = [];

const blocks: string[] = [];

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
let bigArr: string[] = [];
let id = 0;

makeFilesAndSpace();

console.log(bigArr, "bigArr");

modifyBigStr();

console.log(bigArr, "BIG");
console.log(calcCheckSum(), "answer");

function modifyBigStr() {
	for (let z = 0; z < bigArr.length; z++) {
		if (bigArr[z] === ".") {
			for (let u = bigArr.length - 1; u > 0; u--) {
				if (bigArr[u] !== ".") {
					bigArr[z] = bigArr[u];
					bigArr[u] = ".";
					break;
				}
			}
		}
	}
	for (let r = 0; r < bigArr.length; r++) {
		if (bigArr[r] === ".") {
			bigArr.splice(r, 1);
			r--;
		}
	}
}

function makeFilesAndSpace() {
	for (let y = 0; y < files.length; y++) {
		let str = "";
		let otherStr = "";
		for (let e = 0; e < Number(files[y]); e++) {
			bigArr.push(String(id));
		}
		for (let t = 0; t < Number(space[y]); t++) {
			bigArr.push(".");
		}
		blocks.push(str);
		// bigArr.push(str, otherStr);
		id += 1;
	}
}

function calcCheckSum() {
	let sum = 0;
	for (let c = 0; c < bigArr.length; c++) {
		sum += Number(bigArr[c]) * c;
	}
	return sum;
}
