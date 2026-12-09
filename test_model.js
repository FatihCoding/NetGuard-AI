
const ai = require("./netguard_model.js");
const cases = require("./parity_cases.json");

let passed = 0;

for (const row of cases) {
    const actual = ai.predict(row);

    if (actual === row.expected_prediction) {
        passed++;
    } else {
        console.log("MISMATCH:", row.id, actual);
    }
}

console.log("Python-JavaScript matches:",
            passed + "/" + cases.length);

if (passed !== cases.length) {
    process.exit(1);
}

console.log("PARITY TEST: PASS");
