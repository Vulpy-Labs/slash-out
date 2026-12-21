function isGrounded(sprite: Phaser.Physics.Matter.Sprite): boolean {
  const body = sprite.body as MatterJS.BodyType | undefined;
  const matterWorld = sprite.scene?.matter?.world as
    | { engine?: { pairs?: { list?: MatterJS.Pair[] } } }
    | undefined;
  const pairs = matterWorld?.engine?.pairs?.list;

  if (!body || !pairs) return false;

  const targetBody = body.parent ?? body;

  return pairs.some(pair => {
    if (!pair.isActive) return false;

    const rootA = pair.bodyA.parent ?? pair.bodyA;
    const rootB = pair.bodyB.parent ?? pair.bodyB;

    if (rootA !== targetBody && rootB !== targetBody) return false;

    const otherBody = rootA === targetBody ? rootB : rootA;
    if (otherBody.isSensor) return false;

    const normalY = Math.abs(pair.collision?.normal?.y ?? 0);
    const isBelow = otherBody.position.y > targetBody.position.y;

    return normalY > 0.5 && isBelow;
  });
}

export { isGrounded };
