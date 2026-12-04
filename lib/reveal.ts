import { MATERIALS } from '@/data/roofing';
import type { MaterialKey, MaterialSystem } from '@/types/roofing';

export function isElementInRevealRange(
  top: number,
  viewportHeight: number,
  marginPx = 140,
): boolean {
  const safeHeight = viewportHeight > 0 ? viewportHeight : 900;
  return top <= safeHeight + marginPx;
}

export function resolveActiveMaterial(selectedKey: MaterialKey): MaterialSystem {
  return MATERIALS.find((m) => m.key === selectedKey) ?? MATERIALS[0];
}
