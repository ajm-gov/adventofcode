const fs = require('fs');

// THIS GOT VERY MESSY AND I AM NOT HAPPY WITH THIS

function parseInput(input) {
    const [rulesSection, updatesSection] = input.split(/\n\s*\n/);
    const rules = rulesSection.split('\n').map(rule => rule.split("|").map(Number));
    const updates = updatesSection.split('\n').map(update => update.split(",").map(Number));
    return { rules, updates };
}

function isUpdateValid(update, rules) {
    // Map of page positions for current update
    const positionMap = new Map();
    update.forEach((page, index) => {
        positionMap.set(page,index)
    });

    // Checks if rules are respected
    for (const [before, after] of rules) {
        if (positionMap.has(before) && positionMap.has(after)) {
            if (positionMap.get(before) > positionMap.get(after)) {
                return false; // Rule not respected
            }
        }
    }

    return true;
}

function findMiddlePage(update) {
    const middleIndex = Math.floor(update.length / 2);
    return update[middleIndex];
}

function partOne(input) {
    const { rules, updates } = parseInput(input);

    let totalMiddleSum = 0;

    for (const update of updates) {
        if(isUpdateValid(update, rules)) {
            totalMiddleSum += findMiddlePage(update)
        }
    }

    return totalMiddleSum
}

function partTwo(input) {
    const { rules, updates } = parseInput(input);

    function sortHelper(pages, rules) {
        const graph = new Map();
        const inDegree = new Map();

        pages.forEach(page => {
            graph.set(page, []);
            inDegree.set(page, 0);
        });

        for (const [x, y] of rules) {
            if (pages.includes(x) && pages.includes(y)) {
                graph.get(x).push(y);
                inDegree.set(y, inDegree.get(y) + 1);
            }
        }

        const queue = [];
        for (const [page, degree] of inDegree.entries()) {
            if (degree === 0) queue.push(page)
        }

        const sorted = [];
        while (queue.length > 0) {
            const current = queue.shift();
            sorted.push(current);

            for (const neighbor of graph.get(current)) {
                inDegree.set(neighbor, inDegree.get(neighbor) - 1);
                if (inDegree.get(neighbor) === 0) queue.push(neighbor);
            }
        }
        
        return sorted
    }

    function isCorrectlyOrdered(update, rules) {
        const positions = new Map(update.map((page, idx) => [page, idx]));
        return rules.every(([x, y]) => {
            if (positions.has(x) && positions.has(y)) {
                return positions.get(x) < positions.get(y);
            }
            return true;
        })
    }

    const incorrectMiddleSum = updates
        .filter(update => !isCorrectlyOrdered(update, rules))
        .map(update => {
            const sortedUpdate = sortHelper(update, rules);
            const middlePage = sortedUpdate[Math.floor(sortedUpdate.length / 2)];
            return middlePage;
        })
        .reduce((sum, middle) => sum + middle, 0);

    return incorrectMiddleSum;
}

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return
    }

    const formattedData = data.trim();

    const resultOne = partOne(formattedData);
    const resultTwo = partTwo(formattedData);
    console.log("Part one: ", resultOne);
    console.log("Part two", resultTwo)
})