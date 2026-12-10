import {
  CHARACTER_COMBAT,
  CHARACTER_STATE,
  ENTITY_TYPES,
  GUN_STATE,
  SWORD,
  SWORD_STATE,
} from '@/config/constants';
import { DeathDirection } from '@/ecs/components';
import { GlobalEntity } from '@/ecs/entities';
import { GlobalEntityMap } from '@/scenes/game';
import { CollisionHandleProp, ICollisionSystemHandler } from '../types.i';

class PlayerCollisionHandler implements ICollisionSystemHandler {
  handle({ affected, collider, colliderState, entities }: CollisionHandleProp): void {
    if (!this.isValidPlayer({ entity: affected })) return;
    if (!this.isActiveWeaponFromEnemy({ player: affected, weapon: collider, colliderState })) {
      return;
    }
    if (
      !affected.state ||
      affected.state.current === CHARACTER_STATE.DEAD ||
      affected.state.current === CHARACTER_STATE.DEAD_NO_HEAD
    ) {
      return;
    }

    const isDecapitation = this.isSwordHeadOrNeckHit({
      player: affected,
      weapon: collider,
      colliderState,
    });

    affected.state.current = isDecapitation ? CHARACTER_STATE.DEAD_NO_HEAD : CHARACTER_STATE.DEAD;
    affected.state.ticker = CHARACTER_COMBAT.DEATH.DURATION_TICKS;
    affected.state.deathDirection = isDecapitation
      ? this.resolveSwordAttackDirection({ sword: collider, entities })
      : undefined;
  }

  private isActiveWeaponFromEnemy({
    player,
    weapon,
    colliderState,
  }: {
    player: GlobalEntity;
    weapon: GlobalEntity;
    colliderState?: string;
  }): boolean {
    const resolvedState = colliderState ?? weapon.state?.current;
    const isEnemyWeapon = weapon.ownerEntityId !== player.entityId;

    const isActiveSword =
      weapon.entityType === ENTITY_TYPES.SWORD && resolvedState === SWORD_STATE.SLASHING;

    const isActiveBullet =
      weapon.entityType === ENTITY_TYPES.GUN && resolvedState === GUN_STATE.IN_FLIGHT;

    return (isEnemyWeapon && isActiveSword) || isActiveBullet;
  }

  private isSwordHeadOrNeckHit({
    player,
    weapon,
    colliderState,
  }: {
    player: GlobalEntity;
    weapon: GlobalEntity;
    colliderState?: string;
  }): boolean {
    const resolvedState = colliderState ?? weapon.state?.current;
    if (weapon.entityType !== ENTITY_TYPES.SWORD || resolvedState !== SWORD_STATE.SLASHING) {
      return false;
    }

    if (!player.sprite || !weapon.sprite) return false;

    const swordBody = weapon.sprite.body as MatterJS.BodyType | undefined;
    const swordBottomY = swordBody?.bounds?.max.y ?? weapon.sprite.y + SWORD.CONFIG.HEIGHT / 2;
    const playerNeckY = player.sprite.y + CHARACTER_COMBAT.DECAPITATION.NECK_OFFSET_Y;

    return swordBottomY <= playerNeckY;
  }

  private resolveSwordAttackDirection({
    sword,
    entities,
  }: {
    sword: GlobalEntity;
    entities: GlobalEntityMap;
  }): DeathDirection {
    const owner = sword.ownerEntityId ? entities.get(sword.ownerEntityId) : undefined;
    const ownerState = owner?.state?.current;

    if (ownerState === CHARACTER_STATE.SHORT_ATTACK_UP || owner?.input?.up) {
      return { x: 0, y: -1 };
    }

    if (ownerState === CHARACTER_STATE.SHORT_ATTACK_DOWN || owner?.input?.down) {
      return { x: 0, y: 1 };
    }

    const isFlipped =
      owner?.animation?.flipX ?? owner?.sprite?.flipX ?? sword.sprite?.flipX ?? false;
    return { x: isFlipped ? -1 : 1, y: 0 };
  }

  private isValidPlayer({ entity }: { entity: GlobalEntity }): boolean {
    return (
      entity.entityType === ENTITY_TYPES.PLAYER &&
      !!entity.state &&
      !!entity.sprite &&
      !!entity.movement
    );
  }
}

export { PlayerCollisionHandler };
