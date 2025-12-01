import fs from "fs";
import readline from "readline";

export function readInputByLine(inputPath: string): any {
    const input = fs.createReadStream(inputPath, "utf-8");

    const rl = readline.createInterface({
        input,
        crlfDelay: Infinity
    });

    return rl;
}