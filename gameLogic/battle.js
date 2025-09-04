function diceRoll(x, y) {
    const dice = Math.floor(Math.random() * (y - x + 1)) + x;
    console.log("Dice Result: " + dice);
    return dice;
}

function mgkChance(eLife, eMgk) {
    const chanceDice = diceRoll(1, 10);
    let mgkUse = false;

    if (eMgk > 0) {
        if (eLife <= 20) {
            mgkUse = true;
        } else if (eLife <= 30) {
            mgkUse = chanceDice <= 9;
        } else if (eLife <= 50) {
            mgkUse = chanceDice <= 5;
        } else {
            mgkUse = chanceDice <= 3;
        }
    }

    return mgkUse;
}

function mgkUseChoice(eLife, eMgk) {
    const useChanceDice = diceRoll(1, 10);
    let heal = false;

    if (eLife <= 20) {
        heal = true;
    } else if (eLife <= 30) {
        heal = useChanceDice <= 9;
    } else if (eLife <= 50) {
        heal = useChanceDice <= 5;
    } else {
        heal = useChanceDice <= 3;
    }

    return heal;
}

function eNextRollType(eLife, eStr, eSkl, eMgk) {
    let rollType = '';
    const nextRollDice = diceRoll(1, 10);
    const mgkBool = mgkChance(eLife, eMgk);
    const mgkChoiceBool = mgkUseChoice(eLife, eMgk);

    if (mgkBool) {
        rollType = mgkChoiceBool ? 'HEAL' : 'MAGICKA';
    } else {
        if (eStr > eSkl) {
            rollType = nextRollDice >= 7 ? 'STRENGTH' : 'SKILL';
        } else if (eSkl > eStr) {
            rollType = nextRollDice >= 7 ? 'SKILL' : 'STRENGTH';
        } else {
            rollType = nextRollDice >= 5 ? 'SKILL' : 'STRENGTH';
        }
    }
    return rollType;
}

function strAction(opt, hStrO, hSklO, hMgkO, eStrO, eSklO, eMgkO) {
    const hRoll = diceRoll(1, 10);
    let eRoll = diceRoll(1, 10);
    const hStr = hStrO + hRoll;
    const eMgk = 10 + eSklO + eStrO;
    const eStr = eStrO + eRoll;
    const eSkl = eSklO + eRoll;
    let damageValue = 0;
    let loser = '';

    if (opt === 1) {
        if (hStr > eStr) {
            damageValue = hStr - eStr;
            loser = 'e';
        } else if (hStr < eStr) {
            damageValue = eStr - hStr;
            loser = 'h';
        }
    } else if (opt === 2) {
        damageValue = 10;
        loser = hStr > eSkl ? 'e' : 'h';
    } else if (opt === 3) {
        eRoll = 'm';
        if (hStr > eMgk) {
            damageValue = hStr - eMgk;
            loser = 'e';
        } else if (hStr < eMgk) {
            damageValue = eMgk - hStr;
            loser = 'h';
        }
    }

    if (eStrO === 0 && eSklO === 0) eRoll = 'h';

    return [loser, damageValue, hRoll, eRoll];
}

function sklAction(opt, hStrO, hSklO, hMgkO, eStrO, eSklO, eMgkO) {
    const hRoll = diceRoll(1, 10);
    let eRoll = diceRoll(1, 10);
    const hSkl = hSklO + hRoll;
    const eMgk = 10 + eSklO + eStrO;
    const eStr = eStrO + eRoll;
    const eSkl = eSklO + eRoll;
    let damageValue = 0;
    let loser = '';

    if (opt === 1) {
        if (hSkl > eSkl) {
            damageValue = hSkl - eSkl;
            loser = 'e';
        } else if (hSkl < eSkl) {
            damageValue = eSkl - hSkl;
            loser = 'h';
        }
    } else if (opt === 2) {
        damageValue = 10;
        loser = hSkl > eStr ? 'e' : 'h';
    } else if (opt === 3) {
        eRoll = 'm';
        if (hSkl > eMgk) {
            damageValue = hSkl - eMgk;
            loser = 'e';
        } else if (hSkl < eMgk) {
            damageValue = eMgk - hSkl;
            loser = 'h';
        }
    }

    if (eStrO === 0 && eSklO === 0) eRoll = 'h';

    return [loser, damageValue, hRoll, eRoll];
}

function mgkAction(opt, hStrO, hSklO, hMgkO, eStrO, eSklO, eMgkO) {
    const hRoll = diceRoll(1, 10);
    let eRoll = diceRoll(1, 10);
    const hMgk = 10 + hStrO + hSklO;
    const eMgk = 10 + eSklO + eStrO;
    const eStr = eStrO + eRoll;
    const eSkl = eSklO + eRoll;
    let damageValue = 0;
    let loser = '';

    if (opt === 1) {
        if (hMgk > eMgk) {
            eRoll = 'm';
            damageValue = hMgk - eMgk;
            loser = 'e';
        } else if (hMgk < eMgk) {
            damageValue = eMgk - hMgk;
            loser = 'h';
        }
    } else if (opt === 2) {
        damageValue = 15;
        loser = hMgk > eStr ? 'e' : 'h';
    } else if (opt === 3) {
        damageValue = 15;
        loser = hMgk > eSkl ? 'e' : 'h';
    }

    if (eStrO === 0 && eSklO === 0) eRoll = 'h';

    return [loser, damageValue, hRoll, eRoll];
}

function healAction(life, mgk) {
    const healDice = diceRoll(1, 10);
    let healValue = 0;

    if (mgk > 0) {
        if (life <= 20) healValue = 25 + healDice;
        else if (life <= 30) healValue = 20 + healDice;
        else if (life <= 50) healValue = 15 + healDice;
        else healValue = 10 + healDice;
    }
    return healValue;
}

function gameOver(hLife, eLife, turn) {
    if (turn >= 30) return true;
    if (hLife <= 0 || eLife <= 0) return true;
    return false;
}

function battleResponse(action, hLife, hStr, hSkl, hMgk, eLife, eStr, eSkl, eMgk, eNextRoll, turn, tLevel) {
    let hHealValue = 0;
    let eHealValue = 0;
    let result = ["", 0, 0, 0];
    const nextRoll = eNextRollType(eLife, eStr, eSkl, eMgk);
    const over = gameOver(hLife, eLife, turn);

    if (!over) {
        if (eNextRoll === 'HEAL') {
            if (action === 0) {
                eHealValue = healAction(eLife, eMgk);
                result = strAction(1, hStr, hSkl, hMgk, 0, 0, eMgk);
            } else if (action === 1) {
                eHealValue = healAction(eLife, eMgk);
                result = sklAction(1, hStr, hSkl, hMgk, 0, 0, eMgk);
            } else if (action === 2) {
                eHealValue = healAction(eLife, eMgk);
                result = mgkAction(1, hStr, hSkl, hMgk, 0, 0, eMgk);
            } else if (action === 3) {
                hHealValue = healAction(hLife, hMgk);
                eHealValue = healAction(eLife, eMgk);
                result = ["", 0, 0, 'h'];
            }
        } else {
            if (action === 0) {
                if (eNextRoll === 'STRENGTH') result = strAction(1, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else if (eNextRoll === 'SKILL') result = strAction(2, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else result = strAction(3, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
            } else if (action === 1) {
                if (eNextRoll === 'SKILL') result = sklAction(1, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else if (eNextRoll === 'STRENGTH') result = sklAction(2, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else result = sklAction(3, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
            } else if (action === 2) {
                if (eNextRoll === 'MAGICKA') result = mgkAction(1, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else if (eNextRoll === 'STRENGTH') result = mgkAction(2, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
                else result = mgkAction(3, hStr, hSkl, hMgk, eStr, eSkl, eMgk);
            } else if (action === 3) {
                hHealValue = healAction(hLife, hMgk);
                if (eNextRoll === 'MAGICKA') result = mgkAction(1, 0, 0, hMgk, eStr, eSkl, eMgk);
                else if (eNextRoll === 'STRENGTH') result = strAction(1, 0, 0, hMgk, eStr, eSkl, eMgk);
                else if (eNextRoll === 'SKILL') result = sklAction(1, 0, 0, hMgk, eStr, eSkl, eMgk);
                else eHealValue = healAction(eLife, eMgk);
            }
        }
    } else {
        if (hLife <= 0) result = ['oh', 0, 0, 0];
        else if (eLife <= 0) result = ['oe', 0, 0, 0];
        else result = ['ot', 0, 0, 0];
    }

    return {
        loser: result[0],
        damageValue: result[1],
        hRoll: result[2],
        eRoll: result[3],
        hHeal: hHealValue,
        eHeal: eHealValue,
        nextRoll: nextRoll
    };
}

export function battleRequestHandler(action, hLife, hStr, hSkl, hMgk, eLife, eStr, eSkl, eMgk, eNextRoll, turn, tLevel) {
    return battleResponse(action, hLife, hStr, hSkl, hMgk, eLife, eStr, eSkl, eMgk, eNextRoll, turn, tLevel);
}

// Example call
console.log(battleRequestHandler(2, 20, 20, 20, 20, 10, 10, 10, 10, "SKILL", 1, 1));
