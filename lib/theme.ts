import { STORAGE_KEY } from './storageKey';

export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

/**
 * Script inline do <head>, antes da primeira pintura: marca que há JavaScript
 * (data-js, usado pelas animações de entrada) e define data-theme com o tema
 * salvo ou, sem escolha válida, o do sistema.
 */
export const themeScript = `(function(d,t){d.setAttribute('data-js','');try{t=JSON.parse(localStorage.getItem('${STORAGE_KEY}')).theme}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.setAttribute('data-theme',t)})(document.documentElement)`;
