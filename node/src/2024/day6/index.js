import fs from "fs"
import readline from "readline"
import chalk from 'chalk';

const playSpeed = 1

function turnInputInGrid(input) {
    const lines = input.split('\n');

    const masterGrid = lines.map(line => line.split(''));

    return masterGrid
}

function directionSymbol(direction) {
    switch (direction) {
        case "UP": return "^";
        case "DOWN": return "⌄";
        case "RIGHT": return ">";
        case "LEFT": return "<";
    }
}   

function findStartingPositionAndDirection(masterGrid) {
    const positionArrows = {
        "^": "UP",
        "⌄": "DOWN",
        ">": "RIGHT",
        "<": "LEFT"
    };

    for (let row = 0; row < masterGrid.length; row++) {
        for (let col = 0; col < masterGrid[row].length; col++) {
            const char = masterGrid[row][col];
            if (positionArrows[char]) {
                return { row, col, direction: positionArrows[char] };
            }
        }
    }

    console.error("No starting position found :(");
    return null;
}

function move(row, col, direction) {
    switch (direction) {
        case "UP":
            return [row - 1, col];
        case "DOWN":
            return [row + 1, col];
        case "RIGHT":
            return [row, col + 1];
        case "LEFT":
            return [row, col - 1];
    }
}

function rotationTime(direction) {
    const directions = ["UP", "RIGHT", "DOWN", "LEFT"];
    const currentIndex = directions.indexOf(direction);
    const nextIndex = currentIndex === 3 ? 0 : (currentIndex + 1);

    return directions[nextIndex];
}

function visualizeGrid(grid, row, col, direction, currentCount) {
    const focusSize = 11;

    const halfFocus = Math.floor(focusSize / 2);
    const gridHeight = grid.length;
    const gridWidth = grid[0].length;

    // Calculate the boundaries of the focus area
    const startRow = Math.max(row - halfFocus, 0);
    const endRow = Math.min(row + halfFocus, gridHeight - 1);
    const startCol = Math.max(col - halfFocus, 0);
    const endCol = Math.min(col + halfFocus, gridWidth - 1);

    const focusGrid = [];


    // Fill the focus grid with the corresponding portion of the master grid
    for (let r = startRow; r <= endRow; r++) {
        const line = [];
        for (let c = startCol; c <= endCol; c++) {
            if (r === row && c === col) {
                line.push(chalk.white(directionSymbol(direction))); // Movement icon in white
            } else if (grid[r][c] === '.') {
                line.push(chalk.green('.')); // Dots in green
            } else if (grid[r][c] === '#') {
                line.push(chalk.red('#')); // Obstacles in red
            } else {
                line.push(grid[r][c]); // Other characters (uncolored)
            }
        }
        focusGrid.push(line.join(''));
    }

    // Ensure focus grid is always 11x11 by padding with empty spaces if near edges
    while (focusGrid.length < focusSize) {
        if (startRow === 0) {
            focusGrid.unshift(' '.repeat(focusSize));
        } else {
            focusGrid.push(' '.repeat(focusSize));
        }
    }
    for (let i = 0; i < focusGrid.length; i++) {
        if (focusGrid[i].length < focusSize) {
            if (startCol === 0) {
                focusGrid[i] = ' '.repeat(focusSize - focusGrid[i].length) + focusGrid[i];
            } else {
                focusGrid[i] = focusGrid[i] + ' '.repeat(focusSize - focusGrid[i].length);
            }
        }
    }

    // Clear terminal and reset cursor position
    readline.cursorTo(process.stdout, 0, 0); // Move cursor to the top-left corner
    readline.clearScreenDown(process.stdout); // Clear everything below the cursor

    console.log(focusGrid.join('\n'));
    console.log("\nCurrent Position:", { row, col, direction });
    console.log("Total unique positions visited: ", currentCount)
    console.log("Press Ctrl+C to stop.");
}

async function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


async function followingTheRoute(masterGrid, starterData) {
    const obstacleMark = "#";
    const visited = new Set();

    let { row, col, direction } = starterData;

    // Add starting postion per AoC instructions
    visited.add(`${row},${col}`);

    while(true) {
        let [nextRow, nextCol] = move(row, col, direction);

        // Visualize the grid at the current state
        visualizeGrid(masterGrid, row, col, direction, visited.size);

        // Pause for a short time to simulate movement
        await wait(playSpeed); // Adjust time as needed (200ms = 0.2s)

        // check if still in bounds
        if (
            nextRow < 0 ||
            nextRow >= masterGrid.length ||
            nextCol < 0 ||
            nextCol >= masterGrid[0].length
        ) break; // exit loop

        // Check for obstacles
        if (masterGrid[nextRow][nextCol] === obstacleMark) {
            direction = rotationTime(direction);
            continue;
        }

        // Move to next position
        row = nextRow;
        col = nextCol;

        // Mark position as visited
        visited.add(`${row},${col}`);
    }

    return visited.size;
}


function partOne(input) {
    const masterGrid = turnInputInGrid(input);
    const starterData = findStartingPositionAndDirection(masterGrid);
    if (!starterData) return;
    return followingTheRoute(masterGrid, starterData);
}

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file: ", err);
        return
    }

    console.log("Unique positions visited:", partOne(data));
})
