const r = require("raylib");
const chess = require("./chess");
const c = require("./constants");

const getWindowDimensions = ({ padding, cellSize }) => {
    return {
        width: 2 * padding + cellSize * c.CHESS_GRID_LENGTH,
        height: 2 * padding + cellSize * c.CHESS_GRID_LENGTH,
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
                0: r.WHITE,
                1: r.GREEN,
            },
            selectedPiece: { x: 0, y: 0 },
            prevSelectedPiece: { x: 0, y: 0 },
            highlightArray: [],
        },
    };

    world.config.chessGrid = chess.generateChessGrid();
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
            const posY = padding + y * cellSize;
            const color = palette[(x + y) % 2];

            const text =
                chessGrid[y][x].type === "empty"
                    ? " "
                    : chessGrid[y][x].type[0];

            const drawableText = chessGrid[y][x].isWhite
                ? text
                : text.toUpperCase();

            r.DrawRectangle(posX, posY, cellSize, cellSize, color);
            r.DrawText(drawableText, posX + 12, posY + 12, 24, r.BLACK);
        }
    }
};

const drawHighlightPath = (config) => {
    for (const path of config.highlightArray) {
        const posX = config.padding + path.x * config.cellSize;
        const posY = config.padding + path.y * config.cellSize;

        const rect = {
            x: posX,
            y: posY,
            width: config.cellSize,
            height: config.cellSize,
        };
        r.DrawRectangleLinesEx(rect, 5, r.ORANGE);
    }
};

const draw = function (world) {
    r.BeginDrawing();

    drawChessGrid(world.config);
    drawHighlightPath(world.config);

    r.EndDrawing();
};

const isPresentInHighlightedPath = (config) => {
    const { selectedPiece, highlightArray } = config;

    for (const { x, y } of highlightArray) {
        if (selectedPiece.x === x && selectedPiece.y === y) return true;
    }

    return false;
};

const update = function ({ config }) {
    const { padding, cellSize, chessGrid } = config;

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const mouseX = r.GetMouseX();
        const mouseY = r.GetMouseY();

        const selectedCol = Math.floor((mouseX - padding) / cellSize);
        const selectedRow = Math.floor((mouseY - padding) / cellSize);

        if (chess.isOutOfBounds(selectedCol, selectedRow)) return;
        config.prevSelectedPiece = config.selectedPiece;
        config.selectedPiece = { x: selectedCol, y: selectedRow };

        const previousCell =
            chessGrid[config.prevSelectedPiece.y][config.prevSelectedPiece.x];
        const selectedCell = chessGrid[selectedRow][selectedCol];

        if (isPresentInHighlightedPath(config)) {
            selectedCell.type = previousCell.type;
            selectedCell.isWhite = previousCell.isWhite;
            previousCell.type = "empty";
            config.highlightArray = [];
            
            config.currentTurn = !config.currentTurn
            return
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
