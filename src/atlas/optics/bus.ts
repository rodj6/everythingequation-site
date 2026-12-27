/**
 * Passes the position of every piece of glass from the picture to the drawings
 * laid over it, frame by frame, without going through React state. The live
 * engine publishes while it runs; with a still picture the page publishes the
 * same numbers itself.
 */
import type { Projection } from "./views";

export interface GlassFrame {
  projection: Projection;
  /** How far the plate has been cleared for a drawing (0..1). */
  blank: number;
  /** How far the two leaves stand apart (0..1). */
  leaves: number;
  /** How far a reading glass has risen (0..1). */
  glass: number;
}

export class GlassBus {
  frame: GlassFrame | null = null;
  private key = "";
  private readonly listeners = new Set<() => void>();

  publish(frame: GlassFrame): void {
    const { eye, rect, width, height } = frame.projection;
    const key = [...eye.position, ...eye.forward, rect.l, rect.r, rect.t, rect.b, width, height, frame.blank, frame.leaves, frame.glass].map((value) => value.toFixed(4)).join();
    if (key === this.key) return;
    this.key = key;
    this.frame = frame;
    for (const listener of this.listeners) listener();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}
