function diceRoll(x, y) {
    return Math.floor(Math.random() * (y - x + 1)) + x;
}

function lifeEnemy(tLevel) {
    const eStr = diceRoll(1, 10);
    const eSkl = 10 - eStr;
    const eMgk = 1;
    const eLife = 15 + ((tLevel + diceRoll(1, 5)) * 5);
    return [eLife, eStr, eSkl, eMgk];
}

function strEnemy(tLevel) {
    const eStr = diceRoll(7 + tLevel, 10 + (tLevel * 2));
    const eSkl = 10 + (tLevel * 2) - eStr;
    const eMgk = 1;
    const eLife = 25 + (tLevel * 3);
    return [eLife, eStr, eSkl, eMgk];
}

function sklEnemy(tLevel) {
    const eSkl = diceRoll(7 + tLevel, 10 + (tLevel * 2));
    const eStr = 10 + (tLevel * 2) - eSkl;
    const eMgk = 1;
    const eLife = 25 + (tLevel * 3);
    return [eLife, eStr, eSkl, eMgk];
}

function mgkEnemy(tLevel) {
    const eStr = diceRoll(1, 10);
    const eSkl = 10 - eStr;
    const eMgk = 1 + diceRoll(1, tLevel);
    const eLife = 25 + (tLevel / 2);
    return [eLife, eStr, eSkl, eMgk];
}

function newEnemy(tLevel) {
    const rndChoice = diceRoll(1, 4);
    let enemy = null;

    if (rndChoice === 1) {
        enemy = lifeEnemy(tLevel);
    } else if (rndChoice === 2) {
        enemy = strEnemy(tLevel);
    } else if (rndChoice === 3) {
        enemy = sklEnemy(tLevel);
    } else {
        enemy = mgkEnemy(tLevel);
    }

    return enemy;
}

export function enemyRequest(tLevel) {
    const result = newEnemy(tLevel);

    return {
        e_life: result[0],
        e_str: result[1],
        e_skl: result[2],
        e_mgk: result[3]
    };
}

// Example usage:
console.log("New Enemy");
console.log(newEnemy(10));
console.log(enemyRequest(10));
