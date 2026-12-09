// Filter the papers table
(function(){
  var q=document.getElementById('q'),fc=document.getElementById('fc'),fw=document.getElementById('fw'),n=document.getElementById('count');
  var rows=Array.prototype.slice.call(document.querySelectorAll('#pt tbody tr'));
  function run(){
    var s=q.value.toLowerCase(),k=0;
    rows.forEach(function(r){
      var ok=(!fc.value||r.dataset.cat===fc.value)&&(!fw.value||r.dataset.when===fw.value)&&(!s||r.textContent.toLowerCase().indexOf(s)>-1);
      r.hidden=!ok; if(ok)k++;
    });
    n.textContent=k+' of '+rows.length+' papers';
  }
  [q,fc,fw].forEach(function(x){x.addEventListener('input',run)});
  run();
})();
// Copy BibTeX
document.getElementById('copy-bib').addEventListener('click',function(){
  var b=this,t=document.getElementById('bibtex').textContent;
  try{navigator.clipboard.writeText(t).then(function(){b.lastChild.textContent='Copied';setTimeout(function(){b.lastChild.textContent='Copy'},1500)})}catch(e){}
});
// Link to the GitHub repository when served from GitHub Pages
(function(){
  var h=location.hostname;
  if(/\.github\.io$/.test(h)){
    var user=h.split('.')[0],repo=location.pathname.split('/')[1];
    var url='https://github.com/'+user+'/'+(repo||h);
    var el=document.getElementById('code-link');el.querySelector('a').href=url;el.hidden=false;
  }
})();
