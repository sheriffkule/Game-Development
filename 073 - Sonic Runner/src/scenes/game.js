import { makeMotobug } from '../entities/motobug.js';
import { makeRing } from '../entities/ring.js';
import { makeSonic } from '../entities/sonic.js';
import k from '../kaplayCtx.js';

export default function game() {
  k.setGravity(3100);
  const citySfx = k.play('city', {volume: 0.2, loop: true})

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

  let score = 0;
  let scoreMultiPlier = 0;

  const scoreText = k.add([k.text('SCORE : 0', { font: 'mania', size: 72 }), k.pos(20, 20)]);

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
      scoreMultiPlier += 1;
      score += 10 * scoreMultiPlier;
      scoreText.text = `SCORE : ${score}`;
      if (scoreMultiPlier === 1) sonic.ringCollectUI.text = '+10';
      if (scoreMultiPlier > 1) sonic.ringCollectUI.text = `x${scoreMultiPlier}`;
      k.wait(1, () => {
        sonic.ringCollectUI.text = '';
      });
      return;
    }

    k.play('hurt', { volume: 0.5 });
    k.setData('current-score', score)
    k.go('gameover', citySfx);
  });
  sonic.onCollide('ring', (ring) => {
    k.play('ring', { volume: 0.5 });
    k.destroy(ring);
    score += 10;
    scoreText.text = `SCORE : ${score}`;
    sonic.ringCollectUI.text = '+10';
    k.wait(1, () => (sonic.ringCollectUI.text = ''));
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

  const spawnRing = () => {
    const ring = makeRing(k.vec2(1950, 745));
    ring.onUpdate(() => {
      ring.move(-gameSpeed, 0);
    });

    ring.onExitScreen(() => {
      if (ring.pos.x < 0) ring.destroy(ring);
    });

    const waitTIme = k.rand(0.5, 3);
    k.wait(waitTIme, spawnRing);
  };
  spawnRing();

  k.add([k.rect(1920, 300), k.opacity(0), k.area(), k.pos(0, 832), k.body({ isStatic: true })]);

  k.onUpdate(() => {
    if (sonic.isGrounded()) scoreMultiPlier = 0;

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
