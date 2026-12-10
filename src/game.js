// Challenge 001: Collect the coin.
let player, coin, keys, scoreText;
let score = 0;
let speed = 180;

const config = {
  type: Phaser.CANVAS,
  width: 480,
  height: 270,
  parent: "game",
  backgroundColor: "#172735",
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: { create, update }
};

function create() {
  player = this.add.rectangle(80, 190, 30, 30, 0x65b7eb);
  coin = this.add.circle(380, 190, 12, 0xf4cd56);
  scoreText = this.add.text(18, 18, "Score: 0", {
    fontSize: "22px", color: "#ffffff"
  });
  keys = this.input.keyboard.createCursorKeys();
}

function update(time, delta) {
  let direction = 0;
  if (keys.left.isDown) direction = -1;
  if (keys.right.isDown) direction = 1;

  // Touch input uses the same movement rule.
  const pointer = this.input.activePointer;
  if (pointer.isDown) direction = pointer.x < player.x ? -1 : 1;

  // delta is the time since the previous frame, in milliseconds.
  player.x += direction * speed * delta / 1000;
  player.x = Phaser.Math.Clamp(player.x, 15, 465);

  if (Math.abs(player.x - coin.x) < 27) {
    // TODO: increase score and update scoreText.
    coin.x = coin.x > 240 ? 80 : 380;
  }
}

new Phaser.Game(config);

