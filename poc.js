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

const generateChessGrid = function () {
    const chessGrid = initializeChessGrid();

    assignChessPieces(
        chessGrid,
        0,
        [
            "rook",
            "knight",
            "bishop",
            "queen",
            "king",
            "bishop",
            "knight",
            "rook",
        ],
        false,
    );
    assignChessPieces(
        chessGrid,
        1,
        ["empty", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn"],
        false,
    );

    assignChessPieces(
        chessGrid,
        6,
        ["pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn", "pawn"],
        true,
    );

    assignChessPieces(
        chessGrid,
        7,
        [
            "rook",
            "knight",
            "bishop",
            "queen",
            "king",
            "bishop",
            "knight",
            "rook",
        ],
        true,
    );

    return chessGrid;
};

const isOutOfBounds = (row, col) => {
    return row < 0 || col < 0 || row >= 8 || col >= 8;
};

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

const chessGrid = generateChessGrid();
const highlightArray = [];
// chessGrid[3][3].type = "knight"
// chessGrid[3][3].isWhite = true;

// chessGrid[4][5].type = "pawn"
// chessGrid[4][5].isWhite = true
chessGrid[1][3].type = "empty";

chessGrid[6][2].type = "empty";
chessGrid[6][3].type = "empty";
chessGrid[6][4].type = "empty";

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

for (const direction of directions) {
    highlightDirection(chessGrid, 7, 3, highlightArray, direction);
}

console.table(chessGrid);

// highlightDirection(chessGrid, 7, 0, highlightArray, vector)
// highlightKnightDirection(chessGrid, 3, 3, highlightArray)
console.log(highlightArray);
