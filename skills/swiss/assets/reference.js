// Keep the sample offline. A reload starts a new visit with no saved sessions.
const params = new URLSearchParams(location.search);
const longTitle = params.get("long") === "1";
const days = [
  { day: "18", weekday: "周四", sessions: [
    ["09:30", "10:30", "开幕对谈",
      longTitle ? "城市的第二种语言: 从公共交通导视到移动设备上的多语言信息设计" : "城市的第二种语言",
      longTitle ? "The City's Second Language: From Public Wayfinding to Multilingual Interfaces on the Move" : "The City's Second Language",
      "一层 / 主厅",
      "从路牌、站名到商店招牌, 同一条街上有多少种声音? 两位字体设计师带着街头采样, 讨论一座城市如何通过文字被人记住."],
    ["11:00", "12:00", "讲座", "从铅字到像素", "From Metal Type to Pixels", "二层 / 201",
      "并排观察同一段文字的铅印样张和屏幕版本. 比较墨色、字腔和笔画转折, 看媒介如何改变小字号文字的阅读体验."],
    ["14:00", "16:30", "工作坊", "为移动中的人设计", "Designing for People in Motion", "三层 / 工作室",
      "用纸带在场地中标出一条换乘路线, 在转弯、上楼和远距离观看时测试标识. 现场提供材料, 可携带自己的路线草图."],
    ["17:00", "18:00", "圆桌", "看得见的秩序", "Making Order Visible", "一层 / 主厅",
      "三位设计师展示同一组展览资料的不同编排过程, 从第一条对齐线谈到最后一次删改."]
  ] },
  { day: "19", weekday: "周五", sessions: [
    ["10:00", "11:00", "讲座", "界面中的留白", "Space Between Elements", "二层 / 201",
      "通过几个高密度工具界面的改版过程, 观察间距如何影响查找、对比和输入."],
    ["13:30", "15:00", "导览", "沿街阅读", "Reading the Street", "一层 / 东门",
      "从展馆东门出发, 记录街区中手写与印刷文字的尺度和节奏. 雨天改在室内看街区影像."],
    ["16:00", "17:30", "对谈", "谁在使用这张地图", "Who Uses This Map?", "一层 / 主厅",
      "请地图设计师和无障碍测试者复盘一张步行地图的迭代过程, 包括路线选择、地标和易读性测试."]
  ] },
  { day: "20", weekday: "周六", sessions: [
    ["10:30", "12:00", "工作坊", "数字的节奏", "The Rhythm of Numbers", "三层 / 工作室",
      "把一份原始时刻表排成适合手机查看的日程. 比较不同数字宽度、对齐方式和留白带来的变化."],
    ["14:00", "15:00", "讲座", "两种文字, 一套网格", "Two Scripts, One Grid", "二层 / 201",
      "从双语标题到长篇说明, 观察中英文的字号、基线和行距如何配合. 带上一个你想讨论的双语页面."],
    ["16:30", "17:30", "闭幕对谈", "下一座城市", "The Next City", "一层 / 主厅",
      "回看三天工作坊的路线、图纸和页面, 一起讨论哪些设计选择可以带去下一座城市."]
  ] }
];

const program = document.querySelector("#program");
const filters = document.querySelectorAll("[data-day]");
const favorites = document.querySelector("#saved");
const amount = document.querySelector("#amount");
const empty = document.querySelector(".empty");
const statusLine = document.querySelector('[role="status"]');
const dialog = document.querySelector(".sw-dialog");
const action = dialog.querySelector(".sw-primary");
const template = document.querySelector("#session");
let selectedDay = "";
let onlySaved = params.get("empty") === "1";
let activeSession;
const sessions = [];

// Create rows once. Filtering hides them in place so a returning user keeps focus.
for (const { day, weekday, sessions: entries } of days) {
  const section = document.createElement("section");
  section.className = "day sw-grid";
  section.setAttribute("aria-labelledby", "day-" + day);
  section.innerHTML = `<div class="session-day"><h3 id="day-${day}">06.${day}</h3>
    <span class="translation">${weekday}</span></div><ul class="sessions"></ul>`;
  const list = section.querySelector("ul");
  for (const [start, end, type, title, english, venue, description] of entries) {
    const row = template.content.firstElementChild.cloneNode(true);
    const info = row.querySelector(".session-info");
    const save = row.querySelector(".session-save");
    const meta = `06.${day} ${weekday} / ${start}–${end} / ${venue}`;
    const session = { day, row, save, info, title, english, meta, description, saved: false };
    info.querySelector("time").textContent = start;
    info.querySelector(".time .translation").textContent = type;
    info.querySelector("strong").textContent = title;
    info.querySelector("[lang=en]").textContent = english;
    info.querySelector(".venue").textContent = venue;
    save.setAttribute("aria-label", "收藏 " + title);
    save.addEventListener("click", () => toggleSaved(session));
    info.addEventListener("click", () => openSession(session));
    list.append(row);
    sessions.push(session);
  }
  program.append(section);
}

function refresh(message = "") {
  let shown = 0;
  for (const session of sessions) {
    session.row.hidden = (selectedDay !== "" && selectedDay !== session.day) || (onlySaved && !session.saved);
    session.save.setAttribute("aria-pressed", session.saved);
    session.save.title = session.saved ? "取消收藏" : "收藏";
    if (!session.row.hidden) shown++;
  }
  for (const section of program.children) {
    section.hidden = !section.querySelector("li:not([hidden])");
  }
  for (const filter of filters) filter.setAttribute("aria-pressed", filter.dataset.day === selectedDay);
  favorites.setAttribute("aria-pressed", onlySaved);
  document.querySelector("#agenda").textContent = onlySaved ? "我的收藏" : "活动日程";
  document.querySelector(".program-count").textContent = shown + " 场活动";
  empty.hidden = shown > 0;
  empty.querySelector("h3").textContent = selectedDay ? "当天没有收藏的活动" : "还没有收藏";
  empty.querySelector("p").textContent = "点击活动旁的书签, 把感兴趣的场次放在这里.";
  statusLine.textContent = message + (onlySaved ? "我的收藏" : "活动日程") + ", 共 " + shown + " 场";
}

function toggleSaved(session) {
  session.saved = !session.saved;
  amount.textContent = sessions.filter(s => s.saved).length;
  // Defer removing a filtered row until its dialog has returned focus.
  if (dialog.open) {
    action.textContent = session.saved ? "取消收藏" : "加入收藏";
    return;
  }
  refresh(session.saved ? "已收藏. " : "已取消收藏. ");
  if (session.row.hidden) focusNeighbor(session);
}

function focusNeighbor(session) {
  const index = sessions.indexOf(session);
  const next = sessions.slice(index + 1).find(s => !s.row.hidden)
    || sessions.slice(0, index).reverse().find(s => !s.row.hidden);
  (next ? next.save : empty.querySelector("button")).focus();
}

function openSession(session) {
  activeSession = session;
  dialog.querySelector("h2").textContent = session.title;
  dialog.querySelector(".translation").textContent = session.english;
  dialog.querySelector(".detail-meta").textContent = session.meta;
  dialog.querySelector(".detail-copy").textContent = session.description;
  action.textContent = session.saved ? "取消收藏" : "加入收藏";
  dialog.showModal();
  dialog.scrollTop = 0;
}

action.addEventListener("click", () => toggleSaved(activeSession));
dialog.addEventListener("close", () => {
  refresh();
  if (activeSession.row.hidden) focusNeighbor(activeSession);
  else activeSession.info.focus({ preventScroll: true });
});
for (const filter of filters) {
  filter.addEventListener("click", () => {
    selectedDay = filter.dataset.day;
    refresh();
  });
}
favorites.addEventListener("click", () => {
  onlySaved = !onlySaved;
  refresh();
});
empty.querySelector("button").addEventListener("click", () => {
  selectedDay = "";
  onlySaved = false;
  refresh();
  filters[0].focus();
});
refresh();
