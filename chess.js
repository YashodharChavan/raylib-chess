const c = require("./constants");

const isOutOfBounds = (row, col) => {
    return (
        row < 0 ||
        col < 0 ||
        row >= c.CHESS_GRID_LENGTH ||
        col >= c.CHESS_GRID_LENGTH
    );
};

const initializeEliminationShowcase = () => {
    return {
        true: {
            pawn: 0,
            knight: 0,
            king: 0,
            rook: 0,
            bishop: 0,
            queen: 0,
        },
        false: {
            pawn: 0,
            knight: 0,
            king: 0,
            rook: 0,
            bishop: 0,
            queen: 0,
        },
    };
};

const initializeChessGrid = () => {
    const chessGrid = [];

    for (let y = 0; y < c.CHESS_GRID_LENGTH; y++) {
        const chessRow = [];
        for (let x = 0; x < c.CHESS_GRID_LENGTH; x++) {
            chessRow.push({
                type: "empty",
                isWhite: false,
            });
        }
        chessGrid.push(chessRow);
    }

    return chessGrid;
};

const assignChessPieces = (chessGrid, row, types, isWhite) => {
    for (let col = 0; col < c.CHESS_GRID_LENGTH; col++) {
        chessGrid[row][col].type = types[col];
        chessGrid[row][col].isWhite = isWhite;
    }
};

const generateChessGrid = () => {
    const chessGrid = initializeChessGrid();

    assignChessPieces(chessGrid, 0, c.BACK_RANK_PIECES, false);
    assignChessPieces(chessGrid, 1, c.PAWN_RANK_PIECES, false);

    assignChessPieces(chessGrid, 6, c.PAWN_RANK_PIECES, true);
    assignChessPieces(chessGrid, 7, c.BACK_RANK_PIECES, true);

    return chessGrid;
};

module.exports = {
    initializeEliminationShowcase,
    generateChessGrid,
    isOutOfBounds,
};
