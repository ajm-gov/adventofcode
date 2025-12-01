import { readInputByLine } from "../../utils";
import path from "path";

console.log(require("../../utils"));


const numberLockPade = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

function main() {
    const inputPath = path.resolve(__dirname, "./input.txt");
    const lines = readInputByLine(inputPath);

    console.log(lines);
}

main();