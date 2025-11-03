export abstract class BaseRepository<T> {
  abstract create(item: T): Promise<T>;
  abstract update(id: string, item: Partial<T>): Promise<T | null>;
  abstract findById(id: string): Promise<T | null>;
  abstract findAll(): Promise<T[]>;
}
