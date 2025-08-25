// Test suite for Chess Moves App
// Uses Node's built-in "assert" library for simple checks.

import assert from "assert";          // assertion library
import { getMoves } from "../src/moves.js"; // import chess logic

// ✅ Test 1: King moves
// King at D5 should move to 8 possible surrounding squares
assert.deepStrictEqual(
  getMoves("King", "D5").sort(),
  ["C4","C5","C6","D4","D6","E4","E5","E6"].sort()
);

// ✅ Test 2: Queen moves
// Queen at E4 should move horizontally, vertically, and diagonally
assert.deepStrictEqual(
  getMoves("Queen", "E4").sort(),
  [
    // Horizontal & Vertical
    "A4","B4","C4","D4","F4","G4","H4",
    "E1","E2","E3","E5","E6","E7","E8",

    // Diagonals
    "A8","B7","C6","D5",  // up-left
    "F3","G2","H1",       // down-right
    "B1","C2","D3",       // down-left
    "F5","G6","H7"        // up-right
  ].sort()
);

// ✅ Test 3: Pawn moves
// Pawn at G1 should move only one step forward -> G2
assert.deepStrictEqual(
  getMoves("Pawn", "G1").sort(),
  ["G2"].sort()
);

// If we reach this line, all tests passed
console.log("✅ All tests passed!");

