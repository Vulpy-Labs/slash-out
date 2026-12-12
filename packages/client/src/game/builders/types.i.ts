import { GlobalEntity } from '@/ecs/entities';

interface IEntityBuilder<TLoad = void, TBuild = void, TEntity extends GlobalEntity = GlobalEntity> {
  load(props: TLoad): void;
  build(props: TBuild): TEntity;
}

export type { IEntityBuilder };
