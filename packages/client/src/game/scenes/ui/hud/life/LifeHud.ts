import { DEPTH, ENTITY_TYPES, LIFE, SCENE } from '@/config/constants';
import { LifeHudPayloadProp, LifeHudProp, PlayerHudAlign, PlayerLifeHudEntry } from './types.p';

class LifeHud {
  private readonly scene: Phaser.Scene;
  private readonly entries: Map<string, PlayerLifeHudEntry> = new Map();

  constructor({ scene }: LifeHudProp) {
    this.scene = scene;
  }

  load(): void {
    const { TEXTURE_KEY, TEXTURE_PATH } = LIFE.HUD;
    if (!this.scene.textures.exists(TEXTURE_KEY)) {
      this.scene.load.image(TEXTURE_KEY, TEXTURE_PATH);
    }
  }

  create({ entities }: LifeHudPayloadProp): void {
    this.destroy();

    let playerIndex = 0;

    entities.forEach(entity => {
      if (entity.entityType !== ENTITY_TYPES.PLAYER || !entity.life) return;

      const align: PlayerHudAlign = playerIndex === 0 ? 'left' : 'right';
      const entry: PlayerLifeHudEntry = {
        align,
        icons: [],
        lastRenderedLives: -1,
      };

      this.entries.set(entity.entityId, entry);
      this.syncEntryIcons({ entry, count: entity.life.current });
      playerIndex += 1;
    });
  }

  update({ entities }: LifeHudPayloadProp): void {
    this.entries.forEach((entry, entityId) => {
      const entity = entities.get(entityId);
      if (!entity?.life) return;

      if (entry.lastRenderedLives === entity.life.current) return;

      this.syncEntryIcons({ entry, count: entity.life.current });
    });
  }

  destroy(): void {
    this.entries.forEach(entry => {
      entry.icons.forEach(icon => icon.destroy());
    });
    this.entries.clear();
  }

  private syncEntryIcons({ entry, count }: { entry: PlayerLifeHudEntry; count: number }): void {
    const targetCount = Math.max(LIFE.MIN, count);

    while (entry.icons.length < targetCount) {
      const iconIndex = entry.icons.length;
      const icon = this.createIcon({ align: entry.align, index: iconIndex });
      entry.icons.push(icon);
    }

    entry.icons.forEach((icon, index) => {
      icon.setVisible(index < targetCount);
    });

    entry.lastRenderedLives = targetCount;
  }

  private createIcon({
    align,
    index,
  }: {
    align: PlayerHudAlign;
    index: number;
  }): Phaser.GameObjects.Image {
    const { TEXTURE_KEY, ICON_SIZE, ICON_GAP, PADDING_X, PADDING_Y } = LIFE.HUD;
    const step = ICON_SIZE + ICON_GAP;
    const x =
      align === 'left'
        ? PADDING_X + index * step
        : SCENE.WIDTH - PADDING_X - ICON_SIZE - index * step;

    const icon = this.scene.add.image(x, PADDING_Y, TEXTURE_KEY);
    icon.setOrigin(0, 0);
    icon.setScrollFactor(0);
    icon.setDepth(DEPTH.UI);

    return icon;
  }
}

export { LifeHud };
