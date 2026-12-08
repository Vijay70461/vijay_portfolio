/**
 * Runs before paint (inlined in <head>) so there is no theme flash. Dark is the default.
 * Also marks the page as having JavaScript, so scroll-reveal effects only hide
 * content when the script that reveals it can run. If the app bundle never loads
 * (window.__appReady, set by the AppReady component, stays unset), the mark is
 * removed after 4s so nothing stays hidden.
 * Only this script adds the "js" class.
 * Keep the theme logic in sync with applyPreferredTheme() in theme.ts.
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__appReady)d.classList.remove('js')},4000);var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}if(t==='dark')d.classList.add('dark')})()`;
