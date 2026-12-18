var RAG = document.body.dataset.mode === "rag";
var topics = [
  ["⚗️", "کیمیاگری و علم جوهر", "Alchemy & Essence", 1],
  ["🔭", "حرکت افلاک و نجوم", "Celestial Motion", 1],
  ["📖", "فلسفه و حکمت باستان", "Ancient Wisdom", 0],
  ["📐", "ریاضیات و هندسه خوارزمی", "Geometry & Math", 1],
  ["🌿", "طب سنتی و گیاهان", "Ancient Medicine", 0],
  ["🏛️", "تاریخ تمدن‌های کهن", "Lost Empires", 0],
];
var astro =
  '<svg viewBox="0 0 300 250" aria-hidden="true"><g fill="none" stroke="#5b3a23"><circle cx="150" cy="22" r="9" stroke-width="3"/><rect x="143" y="28" width="14" height="14" rx="3" stroke-width="2"/><circle cx="150" cy="130" r="86" stroke-width="5"/><circle cx="150" cy="130" r="76" stroke-width="1.5"/><circle cx="150" cy="130" r="56" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="150" cy="130" r="34" stroke-width="1.5"/><circle cx="150" cy="130" r="4" fill="#5b3a23"/><path d="M150 44v172M64 130h172M92 70l116 120M208 70 92 190" stroke-width=".8"/><path d="M70 170 232 88" stroke-width="6" stroke-linecap="round"/><path d="M70 170 232 88" stroke="#d9a441" stroke-width="2"/></g><g font-size="7" fill="#3b2a18" font-family="Vazirmatn"><text x="188" y="14">نتایج اصلون</text><text x="205" y="60">شبکه‌ی نجومی</text><text x="14" y="95">آفتاب‌گیر</text><text x="222" y="130">ثابت</text><text x="208" y="190">اسطرلاب</text><text x="30" y="168">کمر</text><text x="96" y="232">گردش ثابت</text></g></svg>';
(function () {
  var t = "",
    z = "",
    s = "",
    i,
    a,
    P = Math.PI / 180;
  for (i = 0; i < 72; i++) {
    a = i * 5 * P;
    var r = i % 6 ? 73 : 69;
    t +=
      '<line x1="' +
      (150 + Math.cos(a) * r) +
      '" y1="' +
      (130 + Math.sin(a) * r) +
      '" x2="' +
      (150 + Math.cos(a) * 78) +
      '" y2="' +
      (130 + Math.sin(a) * 78) +
      '"/>';
  }
  for (i = 0; i < 12; i++) {
    a = i * 30 * P;
    z +=
      '<line x1="' +
      (150 + Math.cos(a) * 34) +
      '" y1="' +
      (130 + Math.sin(a) * 34) +
      '" x2="' +
      (150 + Math.cos(a) * 68) +
      '" y2="' +
      (130 + Math.sin(a) * 68) +
      '"/>';
  }
  for (i = 0; i < 6; i++) {
    a = (i * 60 + 20) * P;
    s +=
      '<path d="M' +
      (150 + Math.cos(a) * 58) +
      " " +
      (130 + Math.sin(a) * 58) +
      'l4 6 6 1-5 4 1 6-6-3-6 3 1-6-5-4 6-1z" fill="#d9a441" stroke-width=".8"/>';
  }
  astro =
    '<svg viewBox="0 0 320 260" aria-hidden="true"><g fill="none" stroke="#5b3a23"><circle cx="150" cy="20" r="9" stroke-width="3"/><circle cx="150" cy="20" r="3.5"/><path d="M143 28h14l-3 14h-8z" fill="#d9a441" stroke-width="1.5"/><circle cx="150" cy="130" r="90" stroke-width="6"/><circle cx="150" cy="130" r="84" stroke-width="1" stroke-dasharray="1 2"/><circle cx="150" cy="130" r="80" stroke-width="1.5"/><g stroke-width=".8">' +
    t +
    '</g><circle cx="150" cy="130" r="68" stroke-width="1.2"/><circle cx="150" cy="130" r="34" stroke-width="1.2"/><circle cx="150" cy="130" r="52" stroke-width=".8" stroke-dasharray="2 3"/><ellipse cx="150" cy="122" rx="50" ry="44" stroke-width="1.4"/><circle cx="150" cy="150" r="44" stroke-width=".8"/><circle cx="150" cy="160" r="54" stroke-width=".8"/><g stroke-width=".7">' +
    z +
    "</g>" +
    s +
    '<path d="M150 40v180M60 130h180" stroke-width=".9"/><path d="M72 176 236 90" stroke-width="7" stroke-linecap="round"/><path d="M72 176 236 90" stroke="#d9a441" stroke-width="2.5"/><path d="M236 90l-12-1 6 10z" fill="#5b3a23"/><circle cx="150" cy="130" r="6" fill="#d9a441" stroke-width="2"/></g><g stroke="#5b3a23" stroke-width=".6"><path d="M160 14l26-2M232 52l-20 22M246 110l-14 6M238 178l-24-10M120 238l16-28M52 168l18 6M66 90l22 14"/></g><g font-size="7.5" fill="#3b2a18" font-family="Vazirmatn"><text x="188" y="12">نتایج اصلون</text><text x="228" y="48">شبکه‌ی نجومی</text><text x="246" y="122">ثابت</text><text x="238" y="190">اسطرلاب</text><text x="94" y="252">گردش ثابت</text><text x="14" y="172">کمر</text><text x="6" y="88">آفتاب‌گیر</text></g></svg>';
})();
var chat = document.getElementById("chat"),
  q = document.getElementById("q");
function esc(s) {
  return s.replace(/[&<>]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
  });
}
function bot(html) {
  var d = document.createElement("div");
  d.className = "scroll";
  d.innerHTML = html;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
  return d;
}
function user(t) {
  var d = document.createElement("div");
  d.className = "u";
  d.textContent = "“" + t + "”";
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}
function welcome() {
  chat.innerHTML = "";
  if (RAG) {
    bot(
      "<p>به نام خرد… 📜 فایل خود را در بالا بارگذاری کن، سپس از محتوای آن بپرس.</p>",
    );
    return;
  }
  user("ای دانای اسرار، راز حرکت ستارگان و ساختار اسطرلاب را برایم بازگو کن.");
  bot(
    "<p>به نام خرد و افلاک… 📜✨</p><p>بدان که اسطرلاب، آینه آسمان‌هاست و هر صفحه آن، دایره‌ای از سپهر را نشان می‌دهد:</p><ol><li>صفایح و شبکه‌های نجومی: برای رصد کواکب و تقویم ایام</li><li>خط استوا و برج‌های دوازده‌گانه: میزان گردش زمان</li><li>عقربه‌ها و شاخص‌های برنجی: تعیین ارتفاع شمس و قمر</li></ol>" +
      astro,
  );
}
var ul = document.getElementById("topics"),
  cur = null,
  busy = false;
var API = "/api/conversations/",
  MODE = RAG ? "rag" : "chat";

function getCookie(name) {
  var m = document.cookie.match("(^|; )" + name + "=([^;]*)");
  return m ? decodeURIComponent(m[2]) : "";
}
async function api(url, method, body) {
  var res = await fetch(url, {
    method: method || "GET",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCookie("csrftoken"),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.status === 204 ? null : res.json();
}
function showError(e) {
  console.error(e);
  bot("<p>خطا در ارتباط با سرور ⚠️</p>");
}

function mark(li) {
  ul.querySelectorAll("button").forEach(function (b) {
    b.classList.remove("on");
  });
  if (li) li.firstChild.classList.add("on");
}
function addItem(c) {
  var li = document.createElement("li");
  li.className = "h";
  li.innerHTML =
    '<button type="button"><span class="ic">🖋️</span><span class="t"><b></b></span></button><button class="del" type="button" aria-label="حذف گفتگو" title="حذف">✕</button>';
  li.querySelector("b").textContent = c.title;
  li.firstChild.onclick = function () {
    openConv(c, li);
  };
  attachDel(li.lastChild, function () {
    delConv(c, li);
  });
  ul.appendChild(li);
  return li;
}
function attachDel(d, fn) {
  var tm;
  d.onclick = function (e) {
    e.stopPropagation();
    if (busy) return;
    if (!d.classList.contains("ask")) {
      d.classList.add("ask");
      d.textContent = "حذف؟";
      tm = setTimeout(function () {
        d.classList.remove("ask");
        d.textContent = "✕";
      }, 3000);
      return;
    }
    clearTimeout(tm);
    fn();
  };
}
async function loadConvs() {
  var list = await api(API + "?mode=" + MODE);
  ul.innerHTML = "";
  list.forEach(addItem);
}
async function openConv(c, li) {
  if (busy) return;
  busy = true;
  try {
    var msgs = await api(API + c.id + "/messages/");
    cur = c;
    mark(li);
    chat.innerHTML = "";
    msgs.forEach(function (m) {
      if (m.role === "user") user(m.content);
      else bot("<p>" + esc(m.content).replace(/\n/g, "<br>") + "</p>");
    });
    if (!msgs.length) bot("<p>این لوح هنوز خالی است. 🖋️</p>");
  } catch (e) {
    showError(e);
  }
  busy = false;
}
async function delConv(c, li) {
  try {
    await api(API + c.id + "/", "DELETE");
    li.remove();
    if (cur && cur.id === c.id) {
      cur = null;
      chat.innerHTML = "";
    }
  } catch (e) {
    showError(e);
  }
}
async function ask(t) {
  t = t.trim();
  if (busy || !t || (RAG && !docs.length)) return;
  busy = true;
  try {
    if (!cur) {
      cur = await api(API, "POST", { title: t.slice(0, 50), mode: MODE });
      chat.innerHTML = "";
      var li = addItem(cur);
      ul.prepend(li);
      mark(li);
    }
  } catch (e) {
    busy = false;
    showError(e);
    return;
  }
  user(t);
  q.value = "";
  var w = bot('<div class="typing"><i></i><i></i><i></i></div>');
  try {
    var m = await api(API + cur.id + "/messages/", "POST", { content: t });
    w.innerHTML = "<p>" + esc(m.content).replace(/\n/g, "<br>") + "</p>";
  } catch (e) {
    console.error(e);
    w.innerHTML = "<p>جوابی نرسید، دوباره تلاش کن ⚠️</p>";
  }
  chat.scrollTop = chat.scrollHeight;
  busy = false;
}

document.getElementById("send").onclick = function () {
  ask(q.value);
};
q.addEventListener("keydown", function (e) {
  if (e.key === "Enter") ask(q.value);
});
document.getElementById("newp").onclick = function () {
  if (busy) return;
  cur = null;
  mark(null);
  chat.innerHTML = "";
  bot("<p>لوح تازه‌ای گشوده شد. پرسش خود را بنگار… 🖋️</p>");
};
document.querySelectorAll(".chip").forEach(function (c) {
  c.onclick = function () {
    ask(c.dataset.q);
  };
});
welcome();
loadConvs().catch(showError);
