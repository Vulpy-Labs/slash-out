import { CHARACTER_STATE, DEPTH } from '@/config/constants';
import {
  PostMortemEventProp,
  PostMortemHandlerProp,
  ResolveCorpseTextureProp,
} from '../../types.p';
import { IPostMortemHandler } from '../types.i';

const DEFAULT_RESTING_FRAME = 1;

class CorpsePostMortemHandler implements IPostMortemHandler {
  private readonly scene: Phaser.Scene;
  private readonly corpses: Phaser.GameObjects.Sprite[] = [];

  constructor({ scene }: PostMortemHandlerProp) {
    this.scene = scene;
  }

  onDeathEnd({ entity, snapshot }: PostMortemEventProp): void {
    const texture = this.resolveCorpseTexture({
      entity,
      deathState: snapshot.deathState,
    });
    if (!texture || !this.scene.textures.exists(texture.key)) return;

    const corpse = this.scene.add.sprite(snapshot.x, snapshot.y, texture.key, texture.frame);
    corpse.setFlipX(snapshot.flipX);
    corpse.setDepth(DEPTH.ENTITIES - 1);

    this.corpses.push(corpse);
  }

  destroy(): void {
    this.corpses.forEach(corpse => corpse.destroy());
    this.corpses.length = 0;
  }

  private resolveCorpseTexture({
    entity,
    deathState,
  }: ResolveCorpseTextureProp): { key: string; frame: number } | undefined {
    const animConfig = entity.animation?.animations[deathState];
    if (animConfig?.key) {
      return {
        key: animConfig.key,
        frame: animConfig.end ?? DEFAULT_RESTING_FRAME,
      };
    }

    if (!entity.character) return undefined;

    const spriteName = deathState === CHARACTER_STATE.DEAD_NO_HEAD ? 'spr_deadnohead' : 'spr_dead';

    return {
      key: `${entity.character.name}_${spriteName}_${entity.character.skin}`,
      frame: DEFAULT_RESTING_FRAME,
    };
  }
}

export { CorpsePostMortemHandler };
