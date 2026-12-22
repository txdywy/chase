// 加到手机桌面: opens the game full screen from its own icon, without the browser's bars. Android browsers
// hand over a prompt of their own; on an iPhone only the share menu can do it, and WeChat's page cannot at
// all, so there the link says where to tap. Nothing shows on a computer or once the game runs from the icon.
export function installWay({ua,touch,prompt,standalone}){
 if(standalone||!touch&&!prompt)return null;
 if(prompt)return 'prompt';
 if(/MicroMessenger|QQ\/|Weibo|DingTalk/i.test(ua))return 'inapp';
 if(/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&touch)return 'ios';
 return /Android/.test(ua)?'android':null;
}
export const INSTALL_HELP={
 inapp:'先点右上角「···」，选「在浏览器打开」，再加到桌面。',
 ios:'点浏览器的「分享」按钮，选「添加到主屏幕」。以后从桌面图标打开就是全屏。',
 android:'打开浏览器菜单，选「添加到主屏幕」或「安装应用」。以后从桌面图标打开就是全屏。',
};
export function setupInstall(button,help){
 let prompt=null;
 const shown=q=>matchMedia('(display-mode: '+q+')').matches;
 const way=()=>installWay({ua:navigator.userAgent,touch:navigator.maxTouchPoints>0&&matchMedia('(pointer: coarse)').matches,prompt,
  standalone:navigator.standalone===true||shown('standalone')||shown('fullscreen')&&!document.fullscreenElement});
 const sync=()=>{button.parentElement.hidden=!way();};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;sync();});
 addEventListener('appinstalled',()=>{prompt=null;button.parentElement.hidden=true;});
 button.onclick=async()=>{
  const w=way();
  if(w==='prompt'){const p=prompt;prompt=null;help.hidden=true;p.prompt();await p.userChoice?.catch(()=>{});sync();return;}
  help.textContent=INSTALL_HELP[w]||'';help.hidden=!help.hidden;button.setAttribute('aria-expanded',String(!help.hidden));
 };
 sync();
}
