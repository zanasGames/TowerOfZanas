// battle.js and enemy.js must be imported here if using modules.
// If in a single file context, just paste their contents above this section.

import { battleRequestHandler } from './battle.js';
import { enemyRequest } from './nextEnemy.js';

// Battle + Enemy Service Layer (static context, no Flask needed)

export function battleRoute(data) {
    const {
        action,
        hLife,
        hStrength,
        hSkill,
        hMagicka,
        eLife,
        eStrength,
        eSkill,
        eMagicka,
        eNextAtk,
        turn,
        tLevel
    } = data;

    return battleRequestHandler(
        action,
        hLife,
        hStrength,
        hSkill,
        hMagicka,
        eLife,
        eStrength,
        eSkill,
        eMagicka,
        eNextAtk,
        turn,
        tLevel
    );
}

export function nextEnemyRoute(data) {
    const { t_level } = data;
    return enemyRequest(t_level);
}

// Example usage
console.log("=== Example Battle ===");
console.log(
    battleRoute({
        action: 2,
        hLife: 20,
        hStrength: 20,
        hSkill: 20,
        hMagicka: 20,
        eLife: 10,
        eStrength: 10,
        eSkill: 10,
        eMagicka: 10,
        eNextAtk: "SKILL",
        turn: 1,
        tLevel: 1
    })
);

console.log("=== Example Next Enemy ===");
console.log(nextEnemyRoute({ t_level: 10 }));
