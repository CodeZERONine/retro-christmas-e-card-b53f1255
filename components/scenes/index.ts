import type { ComponentType } from "react";
import type { BlockId } from "@/lib/blocks";
import type { SceneProps } from "./types";
import { TreeScene } from "./tree";
import { NightScene } from "./night";
import { BaublesScene } from "./baubles";
import { WreathScene } from "./wreath";
import { GiftsScene } from "./gifts";
import { CandleScene } from "./candle";
import { SnowScene } from "./snow";
import { CardinalScene } from "./cardinal";
import { VillageScene } from "./village";
import { BellScene } from "./bell";
import { BurstScene } from "./burst";
import { CandyScene } from "./candy";

export type SceneId = Exclude<BlockId, "hero">;

export const SCENES: Record<SceneId, ComponentType<SceneProps>> = {
  tree: TreeScene,
  night: NightScene,
  baubles: BaublesScene,
  wreath: WreathScene,
  gifts: GiftsScene,
  candle: CandleScene,
  snow: SnowScene,
  cardinal: CardinalScene,
  village: VillageScene,
  bell: BellScene,
  burst: BurstScene,
  candy: CandyScene,
};
