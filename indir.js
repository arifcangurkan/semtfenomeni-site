// App Store düğmeleri: uygulama içi tarayıcılar mağazayı açamaz, orada yol gösterilir
(()=>{
const M='https://apps.apple.com/tr/app/semt-fenomeni/id6851865601',u=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(u),and=/Android/.test(u);
const ic=/tiktok|musical_ly|bytedance|Instagram|FBAN|FBAV|Twitter|Snapchat/i.test(u)||(ios&&!/Safari\//.test(u)),tt=/tiktok|musical_ly|bytedance/i.test(u);
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href*="id6851865601"]');if(!a||a.dataset.zorla)return;
  if(and){e.preventDefault();location.href=document.getElementById('haber')?'#haber':'index.html#haber';return}
  if(ios&&ic){e.preventDefault();ac()}
});
let k;
function ac(){
  if(!k){
    const s=document.createElement('style');s.textContent='.ind{border:0;padding:0;margin:auto auto 0;width:100%;max-width:520px;background:#fff;color:#17100d;border-radius:26px 26px 0 0;font:500 17px/1.5 Inter,system-ui,sans-serif}.ind::backdrop{background:rgba(10,6,5,.72)}.ind>div{padding:26px 22px calc(26px + env(safe-area-inset-bottom))}.ind h2{font:400 32px/1.1 Anton,Impact,sans-serif;margin:0 44px 8px 0}.ind p{margin:0 0 16px;max-width:none}.ind ol{margin:0 0 20px;padding:0;list-style:none;display:grid;gap:12px}.ind li{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:center}.ind li i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#ffd21f;font:700 17px Inter,sans-serif}.ind button.kop{width:100%;min-height:56px;border:0;border-radius:14px;background:#c8202a;color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}.ind .x{position:absolute;right:14px;top:14px;width:44px;height:44px;border:0;border-radius:50%;background:#f1ebe4;font-size:24px;line-height:1;cursor:pointer;color:#17100d}.ind .d{display:block;text-align:center;margin-top:16px;color:#17100d}.ind input{width:100%;box-sizing:border-box;margin-top:12px;padding:12px;font-size:16px;border:2px solid #c9bfb4;border-radius:12px}';
    document.head.append(s);k=document.createElement('dialog');k.className='ind';k.setAttribute('aria-labelledby','indb');
    const ad=tt?'TikTok':/Instagram/i.test(u)?'Instagram':'Bu uygulama';
    k.innerHTML='<div><button class="x" type="button" aria-label="Kapat">×</button><h2 id="indb">Son bir adım kaldı</h2><p>'+ad+" App Store'u içeriden açtırmıyor. Şöyle indir:</p><ol><li><i>1</i><span>Sağ üstteki <b>•••</b> simgesine dokun.</span></li><li><i>2</i><span><b>Tarayıcıda aç</b> yazısını seç.</span></li><li><i>3</i><span>Açılan sayfada <b>İndir</b> düğmesine bas.</span></li></ol><button class=\"kop\" type=\"button\">App Store linkini kopyala</button><a class=\"d\" data-zorla=\"1\" href=\""+M+"\">Yine de App Store'u aç</a><p style=\"margin:14px 0 0;text-align:center;font-size:15px\">Ya da App Store'da <b>Semt Fenomeni</b> diye arat.</p></div>";
    document.body.append(k);k.querySelector('.x').onclick=()=>k.close();k.addEventListener('click',e=>{if(e.target===k)k.close()});
    const b=k.querySelector('.kop');b.onclick=async()=>{
      let ok=false;try{await navigator.clipboard.writeText(M);ok=true}catch(h){}
      if(!ok){let i=k.querySelector('input');if(!i){i=document.createElement('input');i.readOnly=true;i.value=M;i.setAttribute('aria-label','App Store linki');b.after(i)}i.focus();i.setSelectionRange(0,M.length);try{ok=document.execCommand('copy')}catch(h){}}
      b.textContent=ok?"Kopyalandı! Safari'ye yapıştır":'Aşağıdaki linke basılı tutup kopyala'};
  }
  k.showModal?k.showModal():k.setAttribute('open','');
}
})();
