// Shared Tailwind class strings and the shared animation curve.

export const ease = [0.22, 1, 0.36, 1]

export const frame = 'mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-14'
export const section = `${frame} scroll-mt-22 py-14 sm:py-20`
export const glass = 'rounded-3xl border border-line bg-gradient-to-br from-[#171b32] to-[#0e1224]'
export const gradientText = 'bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent'

const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors'
export const primary = `${button} bg-gradient-to-r from-[#6d38ca] to-[#3156c5] text-white shadow-[0_8px_28px_#6548d044] hover:from-[#7948d4] hover:to-[#4063ce]`
export const secondary = `${button} border border-line bg-panel/35 text-ink hover:border-accent hover:bg-panel`

export const navLink = 'relative inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-panel hover:text-ink aria-[current=location]:bg-violet-400/10 aria-[current=location]:text-accent'
