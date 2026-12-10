import { PostMortemEventProp } from '../types.p';

interface IPostMortemHandler {
  onDeathStart?({ entity, snapshot, entities }: PostMortemEventProp): void;
  onDeathEnd?({ entity, snapshot, entities }: PostMortemEventProp): void;
  destroy?(): void;
}

export type { IPostMortemHandler };
