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
    const { padding, cellSize, palette } = config;

    for (let y = 0; y < c.CHESS_GRID_LENGTH; y++) {
        for (let x = 0; x < c.CHESS_GRID_LENGTH; x++) {
            const posX = padding + x * cellSize;
            const posY = padding + y * cellSize;
            const color = palette[(x + y) % 2];
            r.DrawRectangle(posX, posY, cellSize, cellSize, color);
        }
    }
};

const draw = function (world) {
    r.BeginDrawing();

    drawChessGrid(world.config)

    r.EndDrawing();
};

const update = function (world) {};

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
