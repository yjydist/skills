/* 无依赖的交互样例。数据仅保留在当前页面内。 */
(() => {
  const root = document.querySelector('.bh');
  const find = s => root.querySelector(s);
  const params = new URLSearchParams(location.search);
  if (params.get('mode') === 'compact') root.dataset.mode = 'compact';
  const notes = [
    {title:'留白如何改变阅读节奏', read:false, text:[
      '把三组标题和正文排成一列。如果每段之间都隔开相同距离，读者就得靠字号猜测每段文字归属于哪个标题。',
      '试着把标题与正文的距离缩到 8 像素，再把每组之间的距离拉到 32 像素。即使暂时遮住文字，你也能从空隙里辨认出三组内容。'
    ]},
    {title:'网格里的非对称构图', read:false, text:[
      '把清单页的可用宽度分成十二列，左边七列留给标题和按钮，右边五列放几何图形。相邻的内容共用边线，整页就有了稳定的对齐关系。',
      '把同一个页面缩到手机宽度，试着把十二列改成四列。保留标题与图形的左右关系，在两列里各放一组内容。遇到长标题时，优先给文字留位置。'
    ]},
    {title:'颜色如何提示下一步', read:true, text:[
      '在清单里找一找蓝色。它出现在主按钮、选中的筛选项和键盘焦点上。红色和黄色只出现在刊头图形中，视觉上醒目，却不承担交互。',
      '试着把页面想象成一张黑白印刷品。按钮还有实心底，选中的筛选项还有下划线，阅读状态还有图标和文字。即使颜色消失，读者依然知道可以做什么。'
    ]}
  ];
  if (params.has('long')) notes[0].title='当清单里出现一个非常长的标题时，如何在窄屏下同时保留编号、状态和可点击的操作入口';
  if (params.has('empty')) notes.forEach(n=>n.read=true);
  let filter = params.has('empty') ? 'unread' : 'all';
  let active = null;
  let origin;
  const two = n => String(n).padStart(2,'0');
  const filters = [...root.querySelectorAll('.filter')];
  const matches = note => filter === 'all' || note.read === (filter === 'read');
  function paintList() {
    const count = notes.filter(n=>n.read).length;
    const totals = {all:notes.length, unread:notes.length-count, read:count};
    find('.amount').textContent = count + ' / ' + notes.length;
    find('.track i').style.width = 100 * count / notes.length + '%';
    filters.forEach(btn=>{
      btn.querySelector('.count').textContent=two(totals[btn.dataset.filter]);
      btn.setAttribute('aria-pressed', String(filter === btn.dataset.filter));
    });
    find('.next').disabled = !totals.unread;
    find('.next span').textContent = totals.unread ? '继续阅读' : '全部读完';
    find('.next svg').style.display = totals.unread ? '' : 'none';
    const list = find('.entries');
    list.replaceChildren();
    notes.forEach((note,i) => {
      if (!matches(note)) return;
      const row=document.createElement('button');
      row.type='button';
      row.className='entry';
      row.dataset.id=String(i);
      row.innerHTML='<span class="index"></span><span class="entry-name"></span><span class="status"><svg aria-hidden="true" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.8" fill="none">'+
        (note.read ? '<path d="M1 8L6 13 15 3"/>' : '<circle cx="8" cy="8" r="5.5"/>')+
        '</svg>'+(note.read?'已读':'未读')+'</span><svg viewBox="0 0 24 24" class="arrow" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20 20 4M5 4H20V19"/></svg>';
      row.querySelector('.index').textContent=two(i+1);
      row.querySelector('.entry-name').textContent=note.title;
      row.addEventListener('click',()=>openNote(i,'row'));
      list.append(row);
    });
    if (!list.childElementCount) {
      list.innerHTML='<div class="empty"><h2></h2><p>切换到“全部”查看完整清单。</p></div>';
      list.querySelector('h2').textContent = filter==='unread' ? '你已读完全部文章' : '还没有已读文章';
    }
  }
  function openNote(i, from) {
    if(i<0) return;
    active=i;
    origin=from;
    const note=notes[i];
    find('.queue').hidden=true;
    find('.reader').hidden=false;
    find('.kicker').textContent=two(i+1)+' / '+two(notes.length)+'　'+(note.read?'已读':'未读');
    find('.article h1').textContent=note.title;
    find('.essay').replaceChildren(...note.text.map(t=>{
      const p=document.createElement('p'); p.textContent=t; return p;
    }));
    find('.mark-read').textContent=note.read?'标为未读并返回':'标为已读并返回';
    find('.article h1').focus();
    root.dispatchEvent(new Event('viewchange'));
  }
  function goBack() {
    find('.reader').hidden=true;
    find('.queue').hidden=false;
    paintList();
    const source=origin==='next' ? find('.next:not(:disabled)') : find('.entry[data-id="'+active+'"]');
    (source || find('.filter[aria-pressed="true"]')).focus();
    active=null;
    root.dispatchEvent(new Event('viewchange'));
  }
  filters.forEach(b=>b.addEventListener('click',()=>{ filter=b.dataset.filter; paintList(); }));
  find('.next').addEventListener('click',()=>openNote(notes.findIndex(n=>!n.read),'next'));
  find('.back').addEventListener('click',goBack);
  find('.mark-read').addEventListener('click',()=>{notes[active].read=!notes[active].read;goBack();});
  root.addEventListener('keydown',e=>{ if(e.key==='Escape' && active!==null) goBack(); });
  paintList();
})();
