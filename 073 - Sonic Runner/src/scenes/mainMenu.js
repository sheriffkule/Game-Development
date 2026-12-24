import { makeSonic } from '../entities/sonic.js';
import k from '../kaplayCtx.js';

export default function mainMenu() {
  if (!k.getData('best-score')) k.setData('best-score', 0);
  k.onButtonPress('jump', () => k.go('game'));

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

  k.add([
    k.text('SONIC RING RUN', { font: 'mania', size: '96' }),
    k.pos(k.center().x, 200),
    k.anchor('center'),
  ]);

  k.add([
    k.text('Press Space/W/Up/Click/Touch to Play', { font: 'mania', size: 32 }),
    k.anchor('center'),
    k.pos(k.center().x, k.center().y - 200),
  ]);

  makeSonic(k.vec2(200, 745));

  k.onUpdate(() => {
    bgPieces[0].move(-100, 0);
    bgPieces[1].pos.x = bgPieces[0].pos.x + bgPieceWidth * 2;

    if (bgPieces[0].pos.x + bgPieceWidth * 2 < 0) {
      bgPieces[0].pos.x = bgPieces[1].pos.x + bgPieceWidth * 2;
      bgPieces.push(bgPieces.shift());
    }

    platforms[0].move(-200, 0);
    platforms[1].pos.x = platforms[0].pos.x + platformWidth * 4;

    if (platforms[0].pos.x + platformWidth * 4 < 0) {
      platforms[0].pos.x = platforms[1].pos.x + platformWidth * 4;
      platforms.push(platforms.shift());
    }
  });
}
