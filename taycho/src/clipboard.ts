export async function copyValue(text: string, notify: (msg: string) => void) {
  try {
    await navigator.clipboard.writeText(text)
    notify("已复制到剪贴板")
    return
  } catch { /* Browsers can deny Clipboard API access in a local file. */ }
  const last = document.activeElement
  const field = document.createElement("textarea")
  field.value = text
  field.className = "sr-only"
  field.readOnly = true
  document.body.append(field)
  field.select()
  let copied = false
  try { copied = document.execCommand("copy") } catch { /* Provide a selectable value below. */ }
  field.remove()
  if (last instanceof HTMLElement) last.focus({preventScroll:true})
  if (copied) notify("已复制到剪贴板")
  else window.prompt("浏览器限制了自动复制，请手动复制以下内容。",text)
}
