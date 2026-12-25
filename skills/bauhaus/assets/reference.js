/* In-memory reading list. Reload to reset. */
(() => {
  const root = document.querySelector('.bh');
  const find = s => root.querySelector(s);
  const params = new URLSearchParams(location.search);
  if (params.get('mode') === 'compact') {
    root.dataset.mode = 'compact';
    find('.mast').append(find('.progress'));
    find('.art').setAttribute('viewBox', '0 16 360 276');
    find('.art').setAttribute('preserveAspectRatio', 'xMaxYMax meet');
  }
  const notes = [
    {title:'留白如何改变阅读节奏', read:false, text:[
      '把三组标题和正文排成一列。如果每段之间都隔开相同距离，读者就得靠字号猜测每段文字归属于哪个标题。',
      '试着把标题与正文的距离缩到 8 像素，再把每组之间的距离拉到 32 像素。即使暂时遮住文字，你也能从空隙里辨认出三组内容。'
    ]},
    {title:'网格里的非对称构图', read:false, text:[
      '让标题、图像和下一段正文共用一条边线，再试着把图像的一角移出这条线。眼睛会在例外处停下来，随后沿着熟悉的边界继续读。',
      '缩到手机宽度时，左右两栏可能已经放不下了。可以让图像先出现，让它的边缘与下方正文对齐。两者之间的关系依旧。'
    ]},
    {title:'颜色如何提示下一步', read:true, text:[
      '蓝色可以是一整幅插图的背景，也可以是筛选项下方的线。一个色块能不能点，往往取决于它的轮廓、所在的位置和旁边的文字。',
      '试着把页面想象成一张黑白印刷品。按钮还有实心底，选中的筛选项还有下划线，阅读状态还有图标和文字。即使颜色消失，读者依然知道可以做什么。'
    ]},
    {title:'从书脊到屏幕的方向感', read:false, text:[
      '一排书里，书脊决定了视线移动的方向。书名、卷号和出版社的位置，替读者把每本书分成几个可以迅速比较的区域。',
      '把时间表里的日期对齐，再让活动名称按自己的长度换行。日期就成了一列书脊，翻找时眼睛有了落点。'
    ]},
    {title:'数字也有自己的字面', read:true, text:[
      '把 11 和 88 放大到相同字号。前者像两根细柱，后者却会占去一整块空间。放进同一个方框时，它们的视觉重心未必在同一处。',
      '在表格中试用等宽数字，观察连续几行金额的小数点。换到封面上的一个大年份时，再按字形调整间距。'
    ]},
    {title:'裁切之后，画面之外', read:false, text:[
      '让一个圆刚好贴住纸边，再把它向外推一小段。前一种位置容易让人注意到相切的细缝，后一种位置却会让人想象纸外还有一部分图像。',
      '用手遮住被裁切的那条边，看看剩下的弧线是否仍能说明物体的方向。若轮廓失去了特征，就把它拉回来一些。'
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
    if (find('.amount strong').textContent !== two(count)) {
      find('.amount strong').textContent = two(count);
      find('.total').textContent = two(notes.length);
    }
    find('.leaves').replaceChildren(...notes.map((note, i) => {
      const leaf = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      leaf.setAttribute('d', 'M180 256Q155 129 16 126V212Q109 209 180 256Z');
      leaf.setAttribute('transform', 'rotate(' + (i * 21) + ' 180 256)');
      leaf.setAttribute('fill', note.read ? 'var(--ui-art-red)' : 'var(--ui-paper)');
      leaf.setAttribute('stroke', 'var(--ui-ink)');
      leaf.setAttribute('stroke-width', '2.5');
      return leaf;
    }));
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
