// Chess Moves Logic (no CLI here)
// This module provides a function `getMoves` to calculate legal moves 
// for King, Queen, and Pawn on an empty 8x8 chess board.

const BOARD_SIZE = 8;

// Chess board files (columns) and ranks (rows)
const FILES = ["A","B","C","D","E","F","G","H"];
const RANKS = ["1","2","3","4","5","6","7","8"];

/**
 * Parse a square string like "D5" into file and rank.
 * Example: "D5" -> { file: "D", rank: 5 }
 */
function parseSquare(square) {
  const file = square[0].toUpperCase(); // letter
  const rank = square[1];               // number
  if (!FILES.includes(file) || !RANKS.includes(rank)) {
    throw new Error(`Invalid square: ${square}`);
  }
  return { file, rank: parseInt(rank) };
}

/**
 * Convert file + rank into square string.
 * Example: ("D", 5) -> "D5"
 */
function squareToStr(file, rank) {
  return `${file}${rank}`;
}

/**
 * Get all legal moves for a piece at a given square.
 * Supported pieces: King, Queen, Pawn
 */
function getMoves(piece, square) {
  const { file, rank } = parseSquare(square);
  const fileIndex = FILES.indexOf(file);   // column index 0-7
  const rankIndex = rank - 1;              // row index 0-7
  let moves = [];

  switch (piece.toLowerCase()) {
    case "king":
      // King can move 1 square in any direction
      for (let df=-1; df<=1; df++) {
        for (let dr=-1; dr<=1; dr++) {
          if (df === 0 && dr === 0) continue; // skip staying on same square
          const f = fileIndex + df;
          const r = rankIndex + dr;
          if (f>=0 && f<BOARD_SIZE && r>=0 && r<BOARD_SIZE) {
            moves.push(squareToStr(FILES[f], r+1));
          }
        }
      }
      break;

    case "queen":
      // Queen moves horizontally & vertically (like Rook)
      for (let i=0; i<BOARD_SIZE; i++) {
        if (i !== fileIndex) moves.push(squareToStr(FILES[i], rank));
        if (i !== rankIndex) moves.push(squareToStr(file, i+1));
      }
      // Queen also moves diagonally (like Bishop)
      for (let df of [-1,1]) {
        for (let dr of [-1,1]) {
          let f = fileIndex+df, r = rankIndex+dr;
          while (f>=0 && f<BOARD_SIZE && r>=0 && r<BOARD_SIZE) {
            moves.push(squareToStr(FILES[f], r+1));
            f += df; r += dr;
          }
        }
      }
      break;

    case "pawn":
      // Simple Pawn move: one step forward (no captures or double moves here)
      if (rankIndex < BOARD_SIZE-1) {
        moves.push(squareToStr(file, rank+1));
      }
      break;

    default:
      throw new Error(`Unsupported piece: ${piece}`);
  }
  return moves;
}

// Export for tests and CLI
export { getMoves };

