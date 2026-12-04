const h = require("./highlightPath");
const CHESS_GRID_LENGTH = 8;

const isOutOfBounds = (row, col) => {
    return (
        row < 0 ||
        col < 0 ||
        row >= CHESS_GRID_LENGTH ||
        col >= CHESS_GRID_LENGTH
    );
};

const DIRECTIONS = {
    queen: [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: -1, y: 0 },
    ],
    knight: [
        { x: -2, y: -1 },
        { x: -1, y: -2 },
        { x: 1, y: -2 },
        { x: 2, y: -1 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: -1, y: 2 },
        { x: -2, y: 1 },
    ],
    rook: [
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: -1, y: 0 },
    ],
    bishop: [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 },
    ],
    king: [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: -1, y: 0 },
    ],
    pawn: [
        { x: 0, y: -1 },
        { x: 0, y: -2 },
        { x: -1, y: -1 },
        { x: 1, y: -1 },
    ],
};

const trackAvailableMoves = (config, row, col, vector) => {
    const { chessGrid, highlightArray, currentTurn } = config;

    const nextRow = vector.y + row;
    const nextCol = vector.x + col;

    if (isOutOfBounds(nextRow, nextCol)) return;

    if (chessGrid[nextRow][nextCol].type === "empty") {
        highlightArray.push({ x: nextCol, y: nextRow });
        trackAvailableMoves(config, nextRow, nextCol, vector);
    }

    if (
        chessGrid[nextRow][nextCol].type !== "empty" &&
        chessGrid[nextRow][nextCol].isWhite === currentTurn
    ) {
        return;
    }

    if (
        chessGrid[nextRow][nextCol].type !== "empty" &&
        chessGrid[nextRow][nextCol].isWhite !== currentTurn
    ) {
        highlightArray.push({ x: nextCol, y: nextRow });
        return;
    }
};

const highlightCommonPiecePath = (config) => {
    const { chessGrid } = config;
    const { x, y } = config.selectedPiece;

    const pieceVector = DIRECTIONS[chessGrid[y][x].type];

    // console.log(pieceVector)
    for (const vector of pieceVector) {
        trackAvailableMoves(config, y, x, vector);
    }
};

const highlightKnightPath = (config) => {
    const { chessGrid, highlightArray, currentTurn } = config;
    const { x: col, y: row } = config.selectedPiece;

    const directions = DIRECTIONS.knight;

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;
        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            chessGrid[nextRow][nextCol].type === "empty" ||
            chessGrid[nextRow][nextCol].isWhite !== currentTurn
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};

const highlightKingPath = (config) => {
    const { chessGrid, highlightArray, currentTurn } = config;
    const { x: col, y: row } = config.selectedPiece;

    const directions = DIRECTIONS.king;

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;

        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            chessGrid[nextRow][nextCol].type === "empty" ||
            chessGrid[nextRow][nextCol].isWhite !== currentTurn
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};

const highlightPawnPath = (config) => {
    const vectorDirection = config.currentTurn ? 1 : -1;
    const pawnOrgVector = DIRECTIONS.pawn;
    const pawnVector = [];

    for (const vector of pawnOrgVector) {
        pawnVector.push({
            x: vector.x * vectorDirection,
            y: vector.y * vectorDirection,
        });
    }

    const { x, y } = config.selectedPiece;

    if (!isOutOfBounds(y + pawnVector[2].y, x + pawnVector[2].x)) {
        const diagonal1 =
            config.chessGrid[y + pawnVector[2].y][x + pawnVector[2].x];

        if (
            diagonal1.type !== "empty" &&
            diagonal1.isWhite !== config.currentTurn
        ) {
            config.highlightArray.push({
                x: x + pawnVector[2].x,
                y: y + pawnVector[2].y,
            });
        }
    }

    if (!isOutOfBounds(y + pawnVector[3].y, x + pawnVector[3].x)) {
        const diagonal2 =
            config.chessGrid[y + pawnVector[3].y][x + pawnVector[3].x];
        if (
            diagonal2.type !== "empty" &&
            diagonal2.isWhite !== config.currentTurn
        ) {
            config.highlightArray.push({
                x: x + pawnVector[3].x,
                y: y + pawnVector[3].y,
            });
        }
    }

    const endRow = config.currentTurn ? 0 : 7;

    if (y !== endRow) {
        const up = config.chessGrid[y + pawnVector[0].y][x + pawnVector[0].x];
        if (up.type === "empty") {
            config.highlightArray.push({
                x: x + pawnVector[0].x,
                y: y + pawnVector[0].y,
            });
        }
    }

    const initialRow = config.currentTurn ? 6 : 1;
    if (y === initialRow) {
        const doubleUp =
            config.chessGrid[y + pawnVector[1].y][x + pawnVector[1].x];
        const up = config.chessGrid[y + pawnVector[0].y][x + pawnVector[0].x];

        if (up.type === "empty" && doubleUp.type === "empty") {
            config.highlightArray.push({
                x: x + pawnVector[1].x,
                y: y + pawnVector[1].y,
            });
        }
    }
};

const HIGHLIGHT_METHODS = {
    pawn: highlightPawnPath,
    knight: highlightKnightPath,
    king: highlightKingPath,
    rook: highlightCommonPiecePath,
    bishop: highlightCommonPiecePath,
    queen: highlightCommonPiecePath,
};

const BACK_RANK_PIECES = [
    "rook",
    "knight",
    "bishop",
    "queen",
    "king",
    "bishop",
    "knight",
    "rook",
];

const PAWN_RANK_PIECES = [
    "pawn",
    "pawn",
    "pawn",
    "pawn",
    "pawn",
    "pawn",
    "pawn",
    "pawn",
];

module.exports = {
    DIRECTIONS,
    HIGHLIGHT_METHODS,
    BACK_RANK_PIECES,
    PAWN_RANK_PIECES,
    CHESS_GRID_LENGTH,
};
