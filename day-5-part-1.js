const oldRules = [];
const updates = [];
const rules = [];

fetch("day-5-data.txt")
	.then((response) => response.text())
	.then((data) => {
		let sum = 0;
		const lines = data.split("\n");
		let arr = oldRules;
		for (let i = 0; i < lines.length; i++) {
			if (lines[i] != "") {
				arr.push(lines[i]);
			} else {
				arr = updates;
			}
		}
		for (let i = 0; i < oldRules.length; i++) {
			rules.push(oldRules[i].split("|"));
		}
		const middles = [];

		for (let i = 0; i < updates.length; i++) {
			const update = updates[i].split(",");
			console.log(update);
			let updateGood = true;
			for (let i = 1; i < update.length; i++) {
				for (let j = 0; j < rules.length; j++) {
					if (rules[j][0] === update[i]) {
						for (let x = i - 1; x >= 0; x--) {
							if (rules[j][1] === update[x]) {
								// // console.log(
								// 	"found break",
								// 	rules[j],
								// 	update,
								// 	"update[i]",
								// 	update[i],
								// 	"update[x]",
								// 	update[x]
								// );
								updateGood = false;
								break;
							}
						}
					}
				}
			}
			if (updateGood) {
				sum += Number(update[Math.trunc(update.length / 2)]);
				console.log("sum", sum);
			}
		}

		console.log("grand total", sum);
	});
