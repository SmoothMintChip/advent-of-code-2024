let input = [];
let sum = 0;

fetch("day-2-data.txt")
	.then((response) => response.text())
	.then((data) => {
		const lines = data.split("\n");
		input = lines;
		console.log(input);
		lines.forEach((line) => {
			if (calcSafeness(line)) {
				sum++;
			}
		});
		console.log(sum);
	})
	.catch((err) => console.log("Error loading file: ", err));

function calcSafeness(line) {
	const nums = toNums(line.split(" "));
	console.log(nums);
	let orginDir = false;
	let currentDir = false;
	for (let i = 0; i < nums.length - 1; i++) {
		if (nums[i] === nums[i + 1]) {
			return false;
		}
		if (nums[i] < nums[i + 1]) {
			if (i === 0) {
				orginDir = true;
			}
			currentDir = true;
			console.log(currentDir);
		} else {
			if (i === 0) {
				orginDir = false;
			}
			currentDir = false;
			console.log(currentDir);
		}
		if (currentDir === orginDir) {
			if (Math.abs(nums[i + 1] - nums[i]) <= 3) {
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

function toNums(arr) {
	const newArr = [];
	for (let i = 0; i < arr.length; i++) {
		newArr.push(Number(arr[i]));
	}
	return newArr;
}
