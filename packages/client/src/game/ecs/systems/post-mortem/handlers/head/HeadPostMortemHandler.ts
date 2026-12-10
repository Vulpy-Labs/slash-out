import { CHARACTER_COMBAT, CHARACTER_STATE, COLLISION_CATEGORY, DEPTH } from '@/config/constants';
import { DeathDirection } from '@/ecs/components';
import { GlobalEntity } from '@/ecs/entities';
import { PostMortemEventProp, PostMortemHandlerProp } from '../../types.p';
import { IPostMortemHandler } from '../types.i';

class HeadPostMortemHandler implements IPostMortemHandler {
  private readonly scene: Phaser.Scene;
  private readonly heads: Phaser.Physics.Matter.Sprite[] = [];

  constructor({ scene }: PostMortemHandlerProp) {
    this.scene = scene;
  }

  onDeathStart({ entity, snapshot }: PostMortemEventProp): void {
    if (snapshot.deathState !== CHARACTER_STATE.DEAD_NO_HEAD) return;

    const textureKey = this.resolveHeadTextureKey({ entity });
    if (!textureKey || !this.scene.textures.exists(textureKey)) return;

    const {
      HEAD_RADIUS,
      HEAD_SPAWN_OFFSET_Y,
      HEAD_BOUNCE,
      HEAD_FRICTION,
      HEAD_FRICTION_AIR,
      HEAD_ANGULAR_VELOCITY,
    } = CHARACTER_COMBAT.DECAPITATION;

    const head = this.scene.matter.add.sprite(
      snapshot.x,
      snapshot.y + HEAD_SPAWN_OFFSET_Y,
      textureKey,
      0
    );

    head.setCircle(HEAD_RADIUS);
    head.setFlipX(snapshot.flipX);
    head.setBounce(HEAD_BOUNCE);
    head.setFriction(HEAD_FRICTION);
    head.setFrictionAir(HEAD_FRICTION_AIR);
    head.setDepth(DEPTH.ENTITIES - 1);
    head.setCollisionCategory(COLLISION_CATEGORY.DEBRIS);
    head.setCollidesWith(COLLISION_CATEGORY.WORLD);

    const launchDirection = this.resolveLaunchDirection({
      deathDirection: entity.state?.deathDirection,
      flipX: snapshot.flipX,
    });
    const velocity = this.resolveLaunchVelocity({ direction: launchDirection });

    head.setVelocity(velocity.vx, velocity.vy);
    head.setAngularVelocity(launchDirection.x < 0 ? -HEAD_ANGULAR_VELOCITY : HEAD_ANGULAR_VELOCITY);

    this.heads.push(head);
  }

  destroy(): void {
    this.heads.forEach(head => head.destroy());
    this.heads.length = 0;
  }

  private resolveHeadTextureKey({ entity }: { entity: GlobalEntity }): string | undefined {
    const animKey = entity.animation?.animations[CHARACTER_STATE.HEAD]?.key;
    if (animKey) return animKey;

    if (!entity.character) return undefined;

    return `${entity.character.name}_spr_head_${entity.character.skin}`;
  }

  private resolveLaunchDirection({
    deathDirection,
    flipX,
  }: {
    deathDirection?: DeathDirection;
    flipX: boolean;
  }): DeathDirection {
    if (deathDirection && (deathDirection.x !== 0 || deathDirection.y !== 0)) {
      return deathDirection;
    }

    return { x: flipX ? 1 : -1, y: 0 };
  }

  private resolveLaunchVelocity({ direction }: { direction: DeathDirection }): {
    vx: number;
    vy: number;
  } {
    const { X, Y } = CHARACTER_COMBAT.DECAPITATION.HEAD_LAUNCH_VELOCITY;

    if (direction.y < 0) {
      return { vx: direction.x * X, vy: Y * 1.2 };
    }

    if (direction.y > 0) {
      return { vx: direction.x * X, vy: Math.abs(Y) * 0.5 };
    }

    return { vx: direction.x * X, vy: Y };
  }
}

export { HeadPostMortemHandler };
