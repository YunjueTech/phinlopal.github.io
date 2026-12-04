export function showBackToTop(path: string, scrollY: number, viewportHeight: number) {
  return ["/", "/journal", "/about"].includes(path) && viewportHeight > 0 && scrollY >= viewportHeight;
}