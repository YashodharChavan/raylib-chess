const r = require("raylib");

const setup = function () {
    const world = {
        screen: {
            width: 600,
            height: 500,
        },
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "TITLE");
    r.SetTargetFPS(60);

    return world;
};

const isRunning = function () {
    return !r.WindowShouldClose();
};

const draw = function (world) {
    r.BeginDrawing();

    r.DrawRectangle(10, 10, 40, 40, r.RED);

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