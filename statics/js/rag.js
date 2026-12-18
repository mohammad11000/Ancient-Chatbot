var docs = [];
(function () {
  var inp = document.getElementById("file"),
    drop = document.getElementById("drop"),
    list = document.getElementById("flist"),
    note = document.getElementById("note"),
    q = document.getElementById("q"),
    MAX = 10 * 1024 * 1024,
    DOCS = "/api/documents/";
  function render() {
    list.innerHTML = "";
    docs.forEach(function (d) {
      var li = document.createElement("li");
      li.innerHTML =
        '<span aria-hidden="true">📄</span><b></b><small></small><button type="button" aria-label="حذف فایل">✕</button>';
      li.children[1].textContent = d.name;
      li.lastChild.onclick = function () {
        remove(d);
      };
      list.appendChild(li);
    });
    q.disabled = !docs.length;
    q.placeholder = docs.length
      ? "از فایل خود بپرس…"
      : "ابتدا یک فایل بارگذاری کن…";
  }
  async function load() {
    var res = await fetch(DOCS);
    if (!res.ok) throw new Error("HTTP " + res.status);
    docs = await res.json();
    render();
  }
  async function upload(f) {
    if (!f.name.toLowerCase().endsWith(".pdf")) {
      note.textContent = "فقط فایل PDF پذیرفته می‌شود.";
      return;
    }
    if (f.size > MAX) {
      note.textContent = "حجم فایل بیشتر از ۱۰ مگابایت است.";
      return;
    }
    note.textContent = "در حال پردازش «" + f.name + "»…";
    var data = new FormData();
    data.append("file", f);
    try {
      var res = await fetch(DOCS, {
        method: "POST",
        headers: { "X-CSRFToken": getCookie("csrftoken") },
        body: data,
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      docs.unshift(await res.json());
      note.textContent = "";
      render();
    } catch (e) {
      console.error(e);
      note.textContent = "آپلود «" + f.name + "» انجام نشد.";
    }
  }
  async function remove(d) {
    try {
      var res = await fetch(DOCS + d.id + "/", {
        method: "DELETE",
        headers: { "X-CSRFToken": getCookie("csrftoken") },
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      docs = docs.filter(function (x) {
        return x.id !== d.id;
      });
      render();
    } catch (e) {
      console.error(e);
      note.textContent = "حذف انجام نشد.";
    }
  }
  async function add(files) {
    for (var f of Array.from(files)) await upload(f);
  }
  ["dragenter", "dragover"].forEach(function (ev) {
    drop.addEventListener(ev, function (e) {
      e.preventDefault();
      drop.classList.add("over");
    });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    drop.addEventListener(ev, function (e) {
      e.preventDefault();
      drop.classList.remove("over");
    });
  });
  drop.addEventListener("drop", function (e) {
    add(e.dataTransfer.files);
  });
  inp.addEventListener("change", function () {
    var files = Array.from(inp.files);
    inp.value = "";
    add(files);
  });
  render();
  load().catch(function (e) {
    console.error(e);
    note.textContent = "لیست فایل‌ها دریافت نشد.";
  });
})();
