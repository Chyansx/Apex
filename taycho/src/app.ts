import type { AppId } from "./shell.ts"
import type { Preferences } from "./preferences.ts"

export interface View {
  navigate?: (path: string) => void
  onPrefs?: (change: Partial<Preferences>) => void
  onDate?: () => void
  dispose?: () => void
}
export type Context = {
  el: HTMLElement
  open: (app: AppId, section?: string) => void
  route: (section: string, replace?: boolean) => void
  notify: (message: string) => void
  close: () => void
}
export type App = (context: Context) => View
