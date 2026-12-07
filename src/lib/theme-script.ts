/**
 * Runs before paint (inlined in <head>) so there is no theme flash. Dark is the default.
 * Also marks the page as having JavaScript, so scroll-reveal effects only hide
 * content when the script that reveals it can run.
 * Keep the theme logic in sync with applyPreferredTheme() in theme.ts.
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}if(t==='dark')d.classList.add('dark')}catch(e){d.classList.add('dark')}})()`;
