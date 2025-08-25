// Chess Moves CLI Entry Point
// This file is responsible for handling command-line arguments
// and printing the moves. The chess logic itself lives in moves.js.

import { getMoves } from "./moves.js";

// Check if the user provided input arguments
// Expected format: "Piece, Square" (e.g. "King, D5")
if (process.argv.length < 3) {
  console.error('Input must be in the format: "Piece, Square" (e.g. "King, D5")');
  process.exit(1); // Exit with error code
}

// Grab the input argument from CLI
// Example: node src/index.js "Queen, E4"
const input = process.argv[2];

// Split into piece and square, trimming spaces
// "Queen, E4" -> ["Queen", "E4"]
const [piece, square] = input.split(",").map(s => s.trim());

try {
  // Call our chess logic to get valid moves
  const moves = getMoves(piece, square);

  // Print moves as a comma-separated list
  console.log(moves.join(", "));
} catch (err) {
  // If anything goes wrong (invalid square, bad piece, etc.)
  console.error(err.message);
  process.exit(1); // Exit with failure code
}

