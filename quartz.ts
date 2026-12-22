import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// Explorer order (runs in the browser, so the function must be self-contained):
// top level in a fixed order, folders before pages, year folders newest first,
// pages newest first, then by title.
ExternalPlugin.Explorer({
  sortFn: (a, b) => {
    const top = ["essays", "projects", "models", "notebook"]
    const ia = top.indexOf((a.slugSegment || "").toLowerCase())
    const ib = top.indexOf((b.slugSegment || "").toLowerCase())
    if (ia !== -1 || ib !== -1) {
      if (ia === -1) return 1
      if (ib === -1) return -1
      return ia - ib
    }
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    if (a.isFolder && b.isFolder) {
      const ya = /^\d{4}$/.test(a.displayName), yb = /^\d{4}$/.test(b.displayName)
      if (ya && yb) return b.displayName.localeCompare(a.displayName)
      return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
    }
    const da = a.data && a.data.date ? new Date(a.data.date).getTime() : 0
    const db = b.data && b.data.date ? new Date(b.data.date).getTime() : 0
    if (da !== db) return db - da
    return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
