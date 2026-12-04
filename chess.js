const c = require("./constants");

const isOutOfBounds = (row, col) => {
    return (
        row < 0 ||
        col < 0 ||
        row >= c.CHESS_GRID_LENGTH ||
        col >= c.CHESS_GRID_LENGTH
    );
};

const initializeChessGrid = () => {
    const width = 8;
    const height = 8;

    const chessGrid = [];

    for (let y = 0; y < height; y++) {
        const chessRow = [];
        for (let x = 0; x < width; x++) {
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
    const width = 8;

    for (let col = 0; col < width; col++) {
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
    generateChessGrid,
    isOutOfBounds
};
