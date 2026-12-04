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

const highlightKnightDirection = (chessGrid, row, col, highlightArray) => {
    const directions = [
        { x: -2, y: -1 },
        { x: -1, y: -2 },
        { x: 1, y: -2 },
        { x: 2, y: -1 },
        { x: 2, y: 1 },
        { x: 1, y: 2 },
        { x: -1, y: 2 },
        { x: -2, y: 1 },
    ];

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;
        const currentTurn = true;
        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            chessGrid[nextRow][nextCol].type === "empty" ||
            chessGrid[nextRow][nextCol].isWhite !== currentTurn
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};

const highlightKingDirection = (chessGrid, row, col, highlightArray) => {
    const directions = [
        { x: -1, y: -1 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 1 },
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: -1, y: 0 },
    ];

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;
        const currentTurn = true;
        if (isOutOfBounds(nextRow, nextCol)) continue;

        if (
            chessGrid[nextRow][nextCol].type === "empty" ||
            chessGrid[nextRow][nextCol].isWhite !== currentTurn
        ) {
            highlightArray.push({ x: nextCol, y: nextRow });
        }
    }
};
