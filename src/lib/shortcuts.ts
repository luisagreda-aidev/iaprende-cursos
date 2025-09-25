// Centralized keyboard shortcuts helpers
export function onEnterSubmit(e: React.KeyboardEvent, cb: () => void) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    cb();
  }
}
