const c = require("./constants");

const highlightDirection = (chessGrid, row, col, highlightArray, vector) => {
    const nextRow = vector.y + row;
    const nextCol = vector.x + col;
    const currentTurn = true;

    if (isOutOfBounds(nextRow, nextCol)) return;

    if (chessGrid[nextRow][nextCol].type === "empty") {
        highlightArray.push({ x: nextCol, y: nextRow });
        highlightDirection(chessGrid, nextRow, nextCol, highlightArray, vector);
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


