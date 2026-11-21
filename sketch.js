const r = require("raylib");

const setup = function () {

};

const update = function () { };

const draw = function () { };

const running = function () {
  return !r.WindowShouldClose();
};
const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};