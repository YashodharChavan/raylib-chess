const r = require("raylib");
const chess = require("./chess");
const c = require("./constants");

const getWindowDimensions = ({ padding, cellSize }) => {
    return {
        width: 2 * padding + cellSize * c.CHESS_GRID_LENGTH,
        height: 4 * padding + cellSize * c.CHESS_GRID_LENGTH + 3 * cellSize,
    };
};

const setup = function () {
    const world = {
        screen: {},
        config: {
            currentTurn: true,
            padding: 10,
            cellSize: 80,
            palette: {
                0: { r: 235, g: 236, b: 209, a: 255 },
                1: { r: 122, g: 148, b: 89, a: 255 },
            },
            selectedPiece: { x: 0, y: 0 },
            prevSelectedPiece: { x: 0, y: 0 },
            highlightArray: [],
            bgColor: { r: 36, g: 34, b: 32, a: 255 },
            time: {
                true: 600,
                false: 600,
            },
            counter: {
                true: 0,
                false: 0,
            },
            initialTime: 600,
            winner: "",
        },
    };

    world.config.chessGrid = chess.generateChessGrid();
    world.config.elimination = chess.initializeEliminationShowcase();

    world.screen = getWindowDimensions(world.config);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "CHESS");
    r.SetTargetFPS(60);

    return world;
};

const isRunning = function () {
    return !r.WindowShouldClose();
};

const drawChessGrid = (config) => {
    const { padding, cellSize, palette, chessGrid } = config;

    for (let y = 0; y < c.CHESS_GRID_LENGTH; y++) {
        for (let x = 0; x < c.CHESS_GRID_LENGTH; x++) {
            const posX = padding + x * cellSize;
            const posY = 2 * padding + 1.5 * cellSize + y * cellSize;
            const color = palette[(x + y) % 2];

            const imagePath =
                c.PIECE_IMAGES[chessGrid[y][x].isWhite][chessGrid[y][x].type];
            const image = r.LoadTexture(imagePath);

            r.DrawRectangle(posX, posY, cellSize, cellSize, color);
            r.DrawTexture(image, posX + 10, posY + 10, r.WHITE);
        }
    }
};

const drawHighlightPath = (config) => {
    const { padding, cellSize, highlightArray } = config;

    for (const path of highlightArray) {
        const posX = padding + path.x * cellSize;
        const posY = 2 * padding + 1.5 * cellSize + path.y * cellSize;

        const rect = {
            x: posX,
            y: posY,
            width: config.cellSize,
            height: config.cellSize,
        };
        r.DrawRectangleLinesEx(rect, 5, r.ORANGE);
    }
};

const drawEliminationShowcase = (config) => {
    const { padding, cellSize } = config;

    const topStartY = padding;
    const bottomStartY = 3 * padding + 9.5 * cellSize;

    const startX = 8 * cellSize - 4.5 * cellSize + padding;
    const scaledSize = cellSize * 0.75;

    const pieces = ["pawn", "knight", "king", "rook", "bishop", "queen"];
    const eliminationColor = { r: 235, g: 236, b: 209, a: 255 };

    for (let y = 0; y < 2; y++) {
        for (let x = 0; x < 6; x++) {
            const topPosX = startX + x * scaledSize;
            const topPosY = topStartY + y * scaledSize;
            const topImagePath = c.PIECE_IMAGES[true][pieces[x]];
            const topImage = r.LoadTexture(topImagePath);

            const bottomPosX = startX + x * scaledSize;
            const bottomPosY = bottomStartY + y * scaledSize;
            const bottomImagePath = c.PIECE_IMAGES[false][pieces[x]];
            const bottomImage = r.LoadTexture(bottomImagePath);

            r.DrawRectangle(
                topPosX,
                topPosY,
                scaledSize,
                scaledSize,
                eliminationColor,
            );

            r.DrawRectangle(
                bottomPosX,
                bottomPosY,
                scaledSize,
                scaledSize,
                eliminationColor,
            );

            if (y === 0) {
                r.DrawTexture(topImage, topPosX, topPosY, r.WHITE);
                r.DrawTexture(bottomImage, bottomPosX, bottomPosY, r.WHITE);
            }

            if (y === 1) {
                const topPieceNumber = config.elimination[false][pieces[x]];
                const bottomPieceNumber = config.elimination[true][pieces[x]];

                r.DrawText(
                    topPieceNumber.toString(),
                    topPosX + 24,
                    topPosY + 16,
                    32,
                    r.BLACK,
                );
                r.DrawText(
                    bottomPieceNumber.toString(),
                    bottomPosX + 24,
                    bottomPosY + 16,
                    32,
                    r.BLACK,
                );
            }
        }
    }
};

const drawRemainingTime = (config) => {
    const { time, currentTurn, cellSize, padding } = config;

    const topTime = time[false];
    const bottomTime = time[true];

    const drawableTopTime = `${Math.floor(topTime / 60)
        .toString()
        .padStart(2, 0)} : ${(topTime % 60).toString().padStart(2, 0)}`;

    const drawableBottomTime = `${Math.floor(bottomTime / 60)
        .toString()
        .padStart(2, 0)} : ${(bottomTime % 60).toString().padStart(2, 0)}`;

    const posX = 1.5 * cellSize + padding;
    const topPosY = cellSize + padding;
    const bottomPosY = 3 * padding + 9.5 * cellSize;

    r.DrawText(drawableTopTime, posX, topPosY, 38, r.RED);
    r.DrawText(drawableBottomTime, posX, bottomPosY, 38, r.RED);
};

const drawPlayerProfile = (config) => {
    const { padding, cellSize } = config;
    const player1Img = r.LoadTexture("player1.png");
    const player2Img = r.LoadTexture("player2.png");

    r.DrawTexture(player1Img, padding, padding, r.WHITE);
    r.DrawTexture(player2Img, padding, 4 * padding + 10 * cellSize, r.WHITE);

    r.DrawText("curious cat", cellSize + padding, padding, 24, r.WHITE);
    r.DrawText(
        "lazy cat",
        cellSize + padding,
        4 * padding + 10 * cellSize,
        24,
        r.WHITE,
    );
};

const drawWinner = (config, screen) => {
    const { padding, cellSize } = config;

    if (config.winner === "") return;

    const text = config.winner + " won!";
    const textWidth = r.MeasureText(text, 100);

    const posX = (2 * padding + 8 * cellSize - textWidth) / 2;
    r.DrawRectangle(
        0,
        0,
        screen.width,
        screen.height,
        r.ColorAlpha(r.BLACK, 0.75),
    );
    r.DrawText(text, posX, 400, 100, r.RED);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(world.config.bgColor);

    drawChessGrid(world.config);
    drawHighlightPath(world.config);
    drawEliminationShowcase(world.config);
    drawRemainingTime(world.config);
    drawPlayerProfile(world.config);

    drawWinner(world.config, world.screen);

    r.EndDrawing();
};

const isPresentInHighlightedPath = (config) => {
    const { selectedPiece, highlightArray } = config;

    for (const { x, y } of highlightArray) {
        if (selectedPiece.x === x && selectedPiece.y === y) return true;
    }

    return false;
};

const detectGameOver = (config) => {
    const { chessGrid } = config;
    let kingCount = 0;
    let isWhiteKingDead = true;
    let isBlackKingDead = true;

    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
            if (chessGrid[y][x].type === "king" && chessGrid[y][x].isWhite) {
                kingCount++;
                isWhiteKingDead = false;
            }

            if (chessGrid[y][x].type === "king" && !chessGrid[y][x].isWhite) {
                kingCount++;
                isBlackKingDead = false;
            }
        }
    }

    return {
        status: kingCount !== 2,
        isWhiteKingDead,
        isBlackKingDead,
    };
};

const update = function ({ config }) {
    const {
        padding,
        cellSize,
        chessGrid,
        elimination,
        currentTurn,
        counter,
        time,
        initialTime,
    } = config;

    const gameOverInfo = detectGameOver(config);

    if (gameOverInfo.status && config.winner === "") {
        if (gameOverInfo.isWhiteKingDead) {
            config.winner = "black";
        }

        if (gameOverInfo.isBlackKingDead) {
            config.winner = "white";
        }
    }

    if (config.winner !== "") return;

    counter[currentTurn] += r.GetFrameTime();
    time[currentTurn] = initialTime - Math.floor(counter[currentTurn]);

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const mouseX = r.GetMouseX();
        const mouseY = r.GetMouseY();

        const selectedCol = Math.floor((mouseX - padding) / cellSize);
        const selectedRow = Math.floor(
            (mouseY - (2 * padding + 1.5 * cellSize)) / cellSize,
        );

        if (chess.isOutOfBounds(selectedCol, selectedRow)) return;
        config.prevSelectedPiece = config.selectedPiece;
        config.selectedPiece = { x: selectedCol, y: selectedRow };

        const previousCell =
            chessGrid[config.prevSelectedPiece.y][config.prevSelectedPiece.x];
        const selectedCell = chessGrid[selectedRow][selectedCol];

        if (isPresentInHighlightedPath(config)) {
            if (selectedCell.type !== "empty")
                elimination[previousCell.isWhite][selectedCell.type]++;

            selectedCell.type = previousCell.type;
            selectedCell.isWhite = previousCell.isWhite;
            previousCell.type = "empty";

            config.highlightArray = [];
            config.currentTurn = !config.currentTurn;
            return;
        }

        if (selectedCell.type === "empty") {
            config.highlightArray = [];
            return;
        }

        config.highlightArray = [];
        if (selectedCell.isWhite !== config.currentTurn) return;

        if (selectedCell.type in c.HIGHLIGHT_METHODS) {
            c.HIGHLIGHT_METHODS[selectedCell.type](config);
        }
    }
};

const tearDown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
