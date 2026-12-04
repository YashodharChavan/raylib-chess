const CHESS_GRID_LENGTH = 8;

const PIECE_VECTORS = {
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

const PIECE_IMAGES = {
    black: {
        queen: "pieces/black/queen.png",
        knight: "pieces/black/knight.png",
        rook: "pieces/black/rook.png",
        bishop: "pieces/black/bishop.png",
        king: "pieces/black/king.png",
        pawn: "pieces/black/pawn.png",
        empty: "pieces/black/empty.png",
    },
    white: {
        queen: "pieces/white/queen.png",
        knight: "pieces/white/knight.png",
        rook: "pieces/white/rook.png",
        bishop: "pieces/white/bishop.png",
        king: "pieces/white/king.png",
        pawn: "pieces/white/pawn.png",
        empty: "pieces/white/empty.png",
    },
};

const isOutOfBounds = (row, col) => {
    return (
        row < 0 ||
        col < 0 ||
        row >= CHESS_GRID_LENGTH ||
        col >= CHESS_GRID_LENGTH
    );
};

const isCellEmpty = (chessGrid, row, col) => {
    return chessGrid[row][col].type === "empty";
};

const isCurrentTurnPiece = (chessGrid, row, col, currentTurn) => {
    return chessGrid[row][col].isWhite === currentTurn;
};

const trackAvailableMoves = (config, row, col, vector) => {
    const { chessGrid, highlightArray, currentTurn } = config;

    const nextRow = vector.y + row;
    const nextCol = vector.x + col;

    if (isOutOfBounds(nextRow, nextCol)) return;

    if (isCellEmpty(chessGrid, nextRow, nextCol)) {
        highlightArray.push({ x: nextCol, y: nextRow });
        trackAvailableMoves(config, nextRow, nextCol, vector);
    }

    if (
        !isCellEmpty(chessGrid, nextRow, nextCol) &&
        isCurrentTurnPiece(chessGrid, nextRow, nextCol, currentTurn)
    ) {
        return;
    }

    if (
        !isCellEmpty(chessGrid, nextRow, nextCol) &&
        !isCurrentTurnPiece(chessGrid, nextRow, nextCol, currentTurn)
    ) {
        highlightArray.push({ x: nextCol, y: nextRow });
        return;
    }
};

const highlightCommonPiecePath = (config) => {
    const { chessGrid } = config;
    const { x, y } = config.selectedPiece;

    const pieceVectors = PIECE_VECTORS[chessGrid[y][x].type];

    for (const vector of pieceVectors) {
        trackAvailableMoves(config, y, x, vector);
    }
};

const highlightKnightPath = (config) => {
    const { chessGrid, highlightArray, currentTurn } = config;
    const { x: col, y: row } = config.selectedPiece;

    const knightVectors = PIECE_VECTORS.knight;

    for (const { x, y } of knightVectors) {
        const nextRow = row + y;
        const nextCol = col + x;
        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            isCellEmpty(chessGrid, nextRow, nextCol) ||
            !isCurrentTurnPiece(chessGrid, nextRow, nextCol, currentTurn)
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};

const highlightKingPath = (config) => {
    const { chessGrid, highlightArray, currentTurn } = config;
    const { x: col, y: row } = config.selectedPiece;

    const kingVectors = PIECE_VECTORS.king;

    for (const { x, y } of kingVectors) {
        const nextRow = row + y;
        const nextCol = col + x;

        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            isCellEmpty(chessGrid, nextRow, nextCol) ||
            !isCurrentTurnPiece(chessGrid, nextRow, nextCol, currentTurn)
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};

const highlightPawnPath = (config) => {
    const vectorDirection = config.currentTurn ? 1 : -1;
    const pawnVectors = [];

    for (const vector of PIECE_VECTORS.pawn) {
        pawnVectors.push({
            x: vector.x * vectorDirection,
            y: vector.y * vectorDirection,
        });
    }

    const { x, y } = config.selectedPiece;

    if (!isOutOfBounds(y + pawnVectors[2].y, x + pawnVectors[2].x)) {
        const diagonal1 =
            config.chessGrid[y + pawnVectors[2].y][x + pawnVectors[2].x];

        if (
            diagonal1.type !== "empty" &&
            diagonal1.isWhite !== config.currentTurn
        ) {
            config.highlightArray.push({
                x: x + pawnVectors[2].x,
                y: y + pawnVectors[2].y,
            });
        }
    }

    if (!isOutOfBounds(y + pawnVectors[3].y, x + pawnVectors[3].x)) {
        const diagonal2 =
            config.chessGrid[y + pawnVectors[3].y][x + pawnVectors[3].x];
        if (
            diagonal2.type !== "empty" &&
            diagonal2.isWhite !== config.currentTurn
        ) {
            config.highlightArray.push({
                x: x + pawnVectors[3].x,
                y: y + pawnVectors[3].y,
            });
        }
    }

    const endRow = config.currentTurn ? 0 : 7;

    if (y !== endRow) {
        const up = config.chessGrid[y + pawnVectors[0].y][x + pawnVectors[0].x];
        if (up.type === "empty") {
            config.highlightArray.push({
                x: x + pawnVectors[0].x,
                y: y + pawnVectors[0].y,
            });
        }
    }

    const initialRow = config.currentTurn ? 6 : 1;
    if (y === initialRow) {
        const doubleUp =
            config.chessGrid[y + pawnVectors[1].y][x + pawnVectors[1].x];
        const up = config.chessGrid[y + pawnVectors[0].y][x + pawnVectors[0].x];

        if (up.type === "empty" && doubleUp.type === "empty") {
            config.highlightArray.push({
                x: x + pawnVectors[1].x,
                y: y + pawnVectors[1].y,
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
    PIECE_VECTORS,
    HIGHLIGHT_METHODS,
    BACK_RANK_PIECES,
    PAWN_RANK_PIECES,
    CHESS_GRID_LENGTH,
    PIECE_IMAGES,
};
