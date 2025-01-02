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
			let updateCorrected = false;
			for (let i = 1; i < update.length; i++) {
				// Looping over all the updates
				for (let j = 0; j < rules.length; j++) {
					// looping over the rules
					if (rules[j][0] === update[i]) {
						// looping over the rules
						for (let x = i - 1; x >= 0; x--) {
							// checking if it's right
							if (rules[j][1] === update[x]) {
								// if it's not right, evalute this
								updateGood = false;
								updateCorrected = true;

								const badUpdate = update[x];
								for (let r = x; r < i; r++) {
									// moves update around
									update[r] = update[r + 1];
								}
								update[i] = badUpdate;

								i = 1;
								j = 0;
								updateGood = true;
								break;
							}
						}
					}
				}
			}
			if (updateCorrected) {
				sum += Number(update[Math.trunc(update.length / 2)]);
				console.log("sum", sum);
			}
		}

		console.log("grand total", sum);
	});
