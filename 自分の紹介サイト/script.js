// ローディング＋記事表示
window.addEventListener('load', ()=>{
  fetch('articles.json')
    .then(res=>res.json())
    .then(articles=>{
      articles.sort((a,b)=>new Date(b.date)-new Date(a.date));
      const container = document.getElementById('articles');
      articles.forEach(a=>{
        const div=document.createElement('div');
        div.className='card'+(a.isAd?' ad':'')+(a.theme?' '+a.theme:'');
        div.innerHTML=`<h3>${a.title}</h3><p>${a.content}</p>`;
        container.appendChild(div);
      });

      // フェードアウト後にコンテンツ表示
      setTimeout(()=>{
        document.getElementById('loading').classList.add('hide');
        setTimeout(()=>document.getElementById('main-content').style.display='block',1500);
      },2500);
    }).catch(err=>console.error(err));
});

// 星をランダム生成
const starsContainer=document.getElementById('stars');
for(let i=0;i<100;i++){
  const star=document.createElement('div');
  star.className='star';
  const size=Math.random()*2+1;
  star.style.width=size+'px';
  star.style.height=size+'px';
  star.style.top=Math.random()*window.innerHeight+'px';
  star.style.left=Math.random()*window.innerWidth+'px';
  starsContainer.appendChild(star);
}

// 流れ星
setInterval(()=>{
  const shooting=document.createElement('div');
  shooting.className='shooting-star';
  shooting.style.top=Math.random()*window.innerHeight*0.5+'px';
  shooting.style.left=Math.random()*window.innerWidth+'px';
  document.body.appendChild(shooting);
  setTimeout(()=>shooting.remove(),1000);
},3000);
