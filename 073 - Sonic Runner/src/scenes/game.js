import { makeMotobug } from '../entities/motobug.js';
import { makeSonic } from '../entities/sonic.js';
import k from '../kaplayCtx.js';

export default function game() {
  k.setGravity(3100);

  const bgPieceWidth = 1920;
  const bgPieces = [
    k.add([k.sprite('chemical-bg'), k.pos(0, 0), k.scale(2), k.opacity(0.8)]),
    k.add([k.sprite('chemical-bg'), k.pos(bgPieceWidth * 2, 0), k.scale(2), k.opacity(0.8)]),
  ];

  const platformWidth = 1280;
  const platforms = [
    k.add([k.sprite('platforms'), k.pos(0, 450), k.scale(4)]),
    k.add([k.sprite('platforms'), k.pos(platformWidth * 4, 450), k.scale(4)]),
  ];

  const sonic = makeSonic(k.vec2(200, 745));
  sonic.setControls();
  sonic.setEvents();
  sonic.onCollide('enemy', (enemy) => {
    if (!sonic.isGrounded()) {
      k.play('destroy', { volume: 0.5 });
      k.play('hyper-ring', { volume: 0.5 });
      k.destroy(enemy);
      sonic.play('jump');
      sonic.jump();
      return;
    }

    k.play('hurt', { volume: 0.5 });
    k.go('gameover ');
  });

  let gameSpeed = 300;
  k.loop(1, () => {
    gameSpeed += 50;
  });

  const spawnMotoBug = () => {
    const motobug = makeMotobug(k.vec2(1950, 773));
    motobug.onUpdate(() => {
      if (gameSpeed < 3000) {
        motobug.move(-(gameSpeed + 300), 0);
        return;
      }

      motobug.move(-gameSpeed, 0);
    });

    motobug.onExitScreen(() => {
      if (motobug.pos.x < 0) motobug.destroy(motobug);
    });

    const waitTIme = k.rand(0.5, 2.5);
    k.wait(waitTIme, spawnMotoBug);
  };
  spawnMotoBug();

  k.add([k.rect(1920, 300), k.opacity(0), k.area(), k.pos(0, 832), k.body({ isStatic: true })]);

  k.onUpdate(() => {
    bgPieces[0].move(-100, 0);
    bgPieces[1].pos.x = bgPieces[0].pos.x + bgPieceWidth * 2;

    bgPieces[0].moveTo(bgPieces[0].pos.x, -sonic.pos.y / 10 - 50);
    bgPieces[1].moveTo(bgPieces[1].pos.x, -sonic.pos.y / 10 - 50);

    if (bgPieces[0].pos.x + bgPieceWidth * 2 < 0) {
      bgPieces[0].pos.x = bgPieces[1].pos.x + bgPieceWidth * 2;
      bgPieces.push(bgPieces.shift());
    }

    platforms[0].move(-gameSpeed, 0);
    platforms[1].pos.x = platforms[0].pos.x + platformWidth * 4;

    if (platforms[0].pos.x + platformWidth * 4 < 0) {
      platforms[0].pos.x = platforms[1].pos.x + platformWidth * 4;
      platforms.push(platforms.shift());
    }
  });
}
