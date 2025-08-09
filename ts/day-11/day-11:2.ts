console.clear();

const path = "day-11-data.txt";
const file = Bun.file(path);
let input = (await file.text()).split(" ");
let data = createIndexMap<string>();
input.forEach((num) => {
	data.add(num);
});

console.log(data.get(0));
console.log(data);
console.log(typeof data);

for (let blink = 0; blink < 75; blink++) {
	let newData = createIndexMap<string>();
	for (const [key, value] of data.map) {
		if (value === "0") {
			// console.log("zero!");
			newData.add("1");
		} else if (value.length % 2 === 0) {
			// console.log("even!");
			let num = value.length / 2;
			let one = value.slice(0, num);
			let two = value.slice(num);
			newData.add(String(Number(one)));
			newData.add(String(Number(two)));
		} else {
			// console.log("none!");
			newData.add(String(Number(value) * 2024));
		}
	}
	// console.log(newData, "newData!");
	// data.log();
	console.log(data.map.size);
	data = newData;
}
console.log(data.map.size, "GRAND TOTAL");

function createIndexMap<T>() {
	const map = new Map<number, T>(); // Creates an empty Map<number, T>
	let index = 0; // Tracks the current index

	return {
		add: (item: T) => map.set(index++, item), // Sets the item at the current index, then increments index
		log: () => console.log(index),
		get: (key: number) => map.get(key),
		getMap: () => map, // Returns the Map when called
		map,
	};
}
