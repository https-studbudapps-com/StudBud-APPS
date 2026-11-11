export const THEME_STORAGE_KEY = 'elec-kit-theme'
export const HEADER_STORAGE_KEY = 'elec-kit-header'

export const HEADER_COLORS = ['navy', 'charcoal', 'copper', 'forest', 'crimson', 'surface'] as const
export type HeaderColor = (typeof HEADER_COLORS)[number]

/** Runs in <head> before paint so the saved theme and header colour apply without a flash. */
export const THEME_BOOT_SCRIPT = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');var d=p==='dark'||((!p||p==='system')&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';var h=localStorage.getItem('${HEADER_STORAGE_KEY}');if(h&&${JSON.stringify(HEADER_COLORS)}.indexOf(h)>0)r.dataset.header=h;}catch(e){}})()`
