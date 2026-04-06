import type { ComponentType } from "react"
import { StandingDesk } from "./desks/standing-desk"
import { ClassicDesk } from "./desks/classic-desk"
import { LShapedDesk } from "./desks/l-shaped-desk"
import { ErgonomicChair } from "./chairs/ergonomic-chair"
import { ExecutiveChair } from "./chairs/executive-chair"
import { MinimalStool } from "./chairs/minimal-stool"
import { Monitor } from "./accessories/monitor"
import { Lamp } from "./accessories/lamp"
import { Plant } from "./accessories/plant"
import { Keyboard } from "./accessories/keyboard"
import { HeadphoneStand } from "./accessories/headphone-stand"

export const furnitureComponents: Record<
  string,
  ComponentType<{ className?: string }>
> = {
  "desk-standing": StandingDesk,
  "desk-classic": ClassicDesk,
  "desk-lshaped": LShapedDesk,
  "chair-ergonomic": ErgonomicChair,
  "chair-executive": ExecutiveChair,
  "chair-minimal": MinimalStool,
  "acc-monitor": Monitor,
  "acc-lamp": Lamp,
  "acc-plant": Plant,
  "acc-keyboard": Keyboard,
  "acc-headphones": HeadphoneStand,
}
