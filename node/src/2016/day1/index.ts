import { readFileSync } from "fs";
import path from "path";

type Directions = 0 | 1 | 2 | 3;

// your existing fast/jump final-distance calculation (unchanged)
function calculateDistance(input: string): number {
  const moves = (input.match(/[LR]\d+/gi) || []).map(m => m.toUpperCase());

  let x = 0;
  let y = 0;
  let direction: Directions = 0;

  for (const move of moves) {
    const turn = move.at(0);
    const distance = parseInt(move.slice(1), 10);

    // Turning logic
    direction = ((direction + (turn === "R" ? 1 : -1) + 4) % 4) as Directions;

    // Move in new direction
    switch (direction) {
      case 0: y += distance; break; // North
      case 1: x += distance; break; // East
      case 2: y -= distance; break; // South
      case 3: x -= distance; break; // West
    }
  }

  return Math.abs(x) + Math.abs(y);
}

// Part 2: find first location visited twice (walk one step at a time)
function findFirstRevisit(input: string): { x: number; y: number } | null {
  const moves = (input.match(/[LR]\d+/gi) || []).map(m => m.toUpperCase());

  let x = 0;
  let y = 0;
  let direction: Directions = 0;

  const visited = new Set<string>();
  visited.add(`${x},${y}`);

  for (const move of moves) {
    const turn = move.at(0);
    const distance = parseInt(move.slice(1), 10);

    // update direction first
    direction = ((direction + (turn === "R" ? 1 : -1) + 4) % 4) as Directions;

    // take `distance` single-block steps
    for (let i = 0; i < distance; i++) {
      switch (direction) {
        case 0: y += 1; break; // North
        case 1: x += 1; break; // East
        case 2: y -= 1; break; // South
        case 3: x -= 1; break; // West
      }

      const key = `${x},${y}`;
      if (visited.has(key)) {
        return { x, y }; // first revisit found
      }
      visited.add(key);
    }
  }

  // no revisit found
  return null;
}

// convenience to compute both outputs
function calculateBoth(input: string) {
  const finalDistance = calculateDistance(input);
  const firstRevisit = findFirstRevisit(input);
  return {
    finalDistance,
    firstRevisitDistance: firstRevisit ? Math.abs(firstRevisit.x) + Math.abs(firstRevisit.y) : null,
    firstRevisitCoord: firstRevisit
  };
}

function main() {
  const inputPath = path.resolve(__dirname, "./input.txt");
  const data = readFileSync(inputPath, "utf-8").trim();

  const { finalDistance, firstRevisitDistance, firstRevisitCoord } = calculateBoth(data);

  console.log("Final Manhattan distance (part 1):", finalDistance);

  if (firstRevisitDistance !== null && firstRevisitCoord) {
    console.log("First location visited twice (part 2):", firstRevisitDistance);
    console.log("First revisit coordinate:", firstRevisitCoord);
  } else {
    console.log("No location was visited twice.");
  }
}

main();
