import { CHARACTER_STATE } from '@/config/constants';
import { CorpsePostMortemHandler, HeadPostMortemHandler, IPostMortemHandler } from './handlers';
import {
  BuildSnapshotProp,
  DeathState,
  PostMortemSnapshot,
  PostMortemSystemProp,
  PostMortemSystemUpdateProp,
  ResolveDeathStateProp,
} from './types.p';

class PostMortemSystem {
  private readonly handlers: IPostMortemHandler[];
  private readonly activeDeaths: Map<string, PostMortemSnapshot> = new Map();

  constructor({ scene }: PostMortemSystemProp) {
    this.handlers = [new CorpsePostMortemHandler({ scene }), new HeadPostMortemHandler({ scene })];
  }

  registerHandler({ handler }: { handler: IPostMortemHandler }): void {
    this.handlers.push(handler);
  }

  update({ entities }: PostMortemSystemUpdateProp): void {
    entities.forEach(entity => {
      if (!entity.state || !entity.sprite) return;

      const deathState = this.resolveDeathState({ state: entity.state.current });
      const existingSnapshot = this.activeDeaths.get(entity.entityId);

      if (deathState) {
        const snapshot = this.buildSnapshot({ entity, deathState });
        this.activeDeaths.set(entity.entityId, snapshot);

        if (!existingSnapshot) {
          this.handlers.forEach(handler => {
            handler.onDeathStart?.({ entity, snapshot, entities });
          });
        }
        return;
      }

      if (existingSnapshot) {
        this.activeDeaths.delete(entity.entityId);
        this.handlers.forEach(handler => {
          handler.onDeathEnd?.({ entity, snapshot: existingSnapshot, entities });
        });
        entity.state.deathDirection = undefined;
      }
    });
  }

  destroy(): void {
    this.activeDeaths.clear();
    this.handlers.forEach(handler => handler.destroy?.());
  }

  private buildSnapshot({ entity, deathState }: BuildSnapshotProp): PostMortemSnapshot {
    const sprite = entity.sprite!;
    const flipX = entity.animation?.flipX ?? sprite.flipX;

    return {
      deathState,
      x: sprite.x,
      y: sprite.y,
      flipX,
    };
  }

  private resolveDeathState({ state }: ResolveDeathStateProp): DeathState | undefined {
    if (state === CHARACTER_STATE.DEAD || state === CHARACTER_STATE.DEAD_NO_HEAD) {
      return state;
    }

    return undefined;
  }
}

export { PostMortemSystem };
