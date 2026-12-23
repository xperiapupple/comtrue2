"use strict";

/* =====================================================================
   1. 데이터 : 나중에 데이터베이스의 표(테이블)로 옮길 부분
   ===================================================================== */

// 상품 분류
const CATEGORIES = [
  { id: 1, name: "사무용 컴퓨터", intro: "문서와 회의, 인터넷 업무에 맞춘 조용하고 작은 컴퓨터" },
  { id: 2, name: "게이밍 컴퓨터", intro: "그래픽카드와 냉각까지 게임에 맞춰 조립한 컴퓨터" },
  { id: 3, name: "노트북", intro: "들고 다니며 일하고 게임하는 노트북" },
  { id: 4, name: "컴퓨터 주변기기", intro: "컴퓨터와 함께 쓰는 모니터와 키보드" }
];

// 상품 (예시)
const PRODUCTS = [
  { id: 1, name: "컴트루 오피스 슬림 S1", category: "사무용 컴퓨터", price: 489000, stock: 30, image: "img/product-1.svg",
    summary: "6코어, 16GB, SSD 512GB", desc: "책상 옆 좁은 틈에도 세워 둘 수 있는 슬림형 사무용 컴퓨터입니다.",
    specs: [["프로세서", "6코어"], ["메모리", "16GB"], ["저장장치", "SSD 512GB"], ["그래픽", "내장 그래픽"], ["크기", "폭 9.5cm 슬림형"]] },
  { id: 2, name: "컴트루 오피스 미니 M1", category: "사무용 컴퓨터", price: 629000, stock: 20, image: "img/product-2.svg",
    summary: "8코어, 16GB, SSD 1TB", desc: "손바닥만 한 크기로 모니터 아래에 놓고 쓰는 미니 컴퓨터입니다.",
    specs: [["프로세서", "8코어"], ["메모리", "16GB"], ["저장장치", "SSD 1TB"], ["그래픽", "내장 그래픽"], ["무선", "와이파이, 블루투스"]] },
  { id: 3, name: "컴트루 게이밍 G5", category: "게이밍 컴퓨터", price: 1590000, stock: 15, image: "img/product-3.svg",
    summary: "8코어, 32GB, 그래픽 12GB", desc: "QHD 모니터로 게임을 즐기는 분께 맞춘 조립컴퓨터입니다.",
    specs: [["프로세서", "8코어"], ["메모리", "32GB"], ["저장장치", "SSD 1TB"], ["그래픽", "외장 그래픽 12GB"], ["냉각", "수랭 쿨러"]] },
  { id: 4, name: "컴트루 게이밍 G9 화이트", category: "게이밍 컴퓨터", price: 2980000, stock: 5, image: "img/product-4.svg",
    summary: "16코어, 64GB, 그래픽 16GB", desc: "4K 게임과 방송, 영상 편집을 함께 하는 분을 위한 상위 모델입니다.",
    specs: [["프로세서", "16코어"], ["메모리", "64GB"], ["저장장치", "SSD 2TB"], ["그래픽", "외장 그래픽 16GB"], ["냉각", "수랭 쿨러, 앞면 팬 3개"]] },
  { id: 5, name: "컴트루 노트 14", category: "노트북", price: 890000, stock: 25, image: "img/product-5.svg",
    summary: "14형, 1.2kg, SSD 512GB", desc: "가방에 넣어도 부담이 적은 1.2kg 문서 작업용 노트북입니다.",
    specs: [["화면", "14형 FHD+"], ["프로세서", "8코어"], ["메모리", "16GB"], ["저장장치", "SSD 512GB"], ["무게", "1.2kg"]] },
  { id: 6, name: "컴트루 게이밍 노트 16", category: "노트북", price: 1890000, stock: 10, image: "img/product-6.svg",
    summary: "16형 165Hz, 그래픽 8GB", desc: "165Hz 화면과 외장 그래픽을 갖춘 게이밍 노트북입니다.",
    specs: [["화면", "16형 QHD+ 165Hz"], ["프로세서", "10코어"], ["메모리", "32GB"], ["저장장치", "SSD 1TB"], ["그래픽", "외장 그래픽 8GB"]] },
  { id: 7, name: "컴트루 모니터 27 QHD", category: "컴퓨터 주변기기", price: 289000, stock: 40, image: "img/product-7.svg",
    summary: "27형 QHD, 165Hz", desc: "업무와 게임에 두루 맞는 27형 QHD 모니터입니다.",
    specs: [["화면", "27형 QHD"], ["주사율", "165Hz"], ["패널", "IPS"], ["단자", "HDMI 2개, DP 1개"]] },
  { id: 8, name: "컴트루 기계식 키보드 K75", category: "컴퓨터 주변기기", price: 89000, stock: 50, image: "img/product-8.svg",
    summary: "적축, 유무선 겸용", desc: "소음이 적은 적축을 넣어 사무실에서도 쓰기 좋은 키보드입니다.",
    specs: [["방식", "기계식 적축"], ["배열", "숫자판 없는 소형 배열"], ["연결", "USB-C, 블루투스"], ["키캡", "PBT 이중사출"]] }
];

// 회원 등급 (minSpent: 이 금액 이상 구매하면 해당 등급, rate: 적립률 %)
const GRADES = [
  { id: 1, name: "일반", minSpent: 0, rate: 2 },
  { id: 2, name: "실버", minSpent: 1000000, rate: 4 },
  { id: 3, name: "골드", minSpent: 3000000, rate: 7 },
  { id: 4, name: "VIP", minSpent: 5000000, rate: 10 }
];

const JOIN_POINTS = 10000;     // 가입 축하 포인트
const SLIDE_SECONDS = 6;       // 첫 화면 사진이 바뀌는 간격(초)

/* =====================================================================
   2. 저장소 : 지금은 브라우저(localStorage)에 저장
      데이터베이스를 연결할 때 이 부분만 바꾸면 됩니다.
      users  : { id, name, email, salt, passwordHash, points, joinedAt }
      orders : { id, userId, date, items, total, usedPoints, paid, earnedPoints, ... }
      points : { id, userId, date, amount, reason }
      carts  : { "회원번호 또는 guest": [{ productId, qty }] }
      sold   : { "상품번호": 팔린 수량 }
   ===================================================================== */
const memory = {}; // 브라우저 저장이 막혀 있을 때 대신 쓰는 임시 저장
const db = {
  load(name, empty) {
    try {
      const text = localStorage.getItem("comtrue_" + name);
      if (text !== null) return JSON.parse(text);
    } catch (e) { /* 아래 임시 저장을 사용 */ }
    return name in memory ? JSON.parse(memory[name]) : empty;
  },
  save(name, value) {
    memory[name] = JSON.stringify(value);
    try { localStorage.setItem("comtrue_" + name, memory[name]); } catch (e) { /* 임시 저장만 유지 */ }
  }
};

/* =====================================================================
   3. 자주 쓰는 도구
   ===================================================================== */
const $ = (selector, parent = document) => parent.querySelector(selector);
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
// 사용자가 입력한 글자가 HTML 로 실행되지 않게 바꿔 줍니다.
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const stockOf = (p) => Math.max(0, p.stock - (db.load("sold", {})[p.id] || 0));

let toastTimer;
function toast(html) {
  const box = $("#toast");
  box.innerHTML = html;
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 3500);
}

/* =====================================================================
   4. 회원 · 등급 · 포인트
   ===================================================================== */
function currentUser() {
  const id = db.load("session", null);
  return id ? db.load("users", []).find((u) => u.id === id) || null : null;
}
const ordersOf = (user) => db.load("orders", []).filter((o) => o.userId === user.id);
const spentOf = (user) => ordersOf(user).reduce((sum, o) => sum + o.paid, 0);
const gradeFor = (spent) => GRADES.filter((g) => spent >= g.minSpent).pop();
const gradeOf = (user) => gradeFor(user ? spentOf(user) : 0);
const earnFor = (amount, grade) => Math.floor(amount * grade.rate / 100);

function changePoints(userId, amount, reason) {
  const users = db.load("users", []);
  users.find((u) => u.id === userId).points += amount;
  db.save("users", users);
  db.save("points", [{ id: newId(), userId, date: new Date().toISOString(), amount, reason }, ...db.load("points", [])]);
}

// 비밀번호는 그대로 저장하지 않고 알아볼 수 없는 값으로 바꿔 저장합니다.
async function hashPassword(password, salt) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + password));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function startSession(user) {
  // 로그인 전에 담은 상품을 회원 장바구니로 합칩니다.
  const carts = db.load("carts", {});
  const mine = carts[user.id] || [];
  (carts.guest || []).forEach((g) => {
    const same = mine.find((c) => c.productId === g.productId);
    if (same) same.qty += g.qty; else mine.push(g);
  });
  carts[user.id] = mine;
  delete carts.guest;
  db.save("carts", carts);
  db.save("session", user.id);
}

function logout() {
  db.save("session", null);
  go("#/");
  toast("로그아웃했습니다.");
}

/* =====================================================================
   5. 장바구니
   ===================================================================== */
const cartKey = () => (currentUser() || { id: "guest" }).id;
function getCart() {
  // 팔린 뒤 줄어든 재고보다 많이 담겨 있으면 재고에 맞춥니다.
  return (db.load("carts", {})[cartKey()] || [])
    .map((c) => ({ productId: c.productId, qty: findProduct(c.productId) ? Math.min(c.qty, stockOf(findProduct(c.productId))) : 0 }))
    .filter((c) => c.qty > 0);
}
function saveCart(cart) {
  const carts = db.load("carts", {});
  carts[cartKey()] = cart;
  db.save("carts", carts);
  renderHeader();
}
const sumOf = (cart) => cart.reduce((sum, c) => sum + findProduct(c.productId).price * c.qty, 0);
const toQty = (value, max) => Math.max(1, Math.min(max, parseInt(value, 10) || 1));

function addToCart(productId, qty) {
  const product = findProduct(productId);
  const cart = getCart();
  const same = cart.find((c) => c.productId === product.id);
  const before = same ? same.qty : 0;
  const after = Math.min(stockOf(product), before + qty);
  if (after === before) return toast(`재고 ${after}개를 이미 모두 담았습니다. <a href="#/cart">장바구니 보기</a>`);
  if (same) same.qty = after; else cart.push({ productId: product.id, qty: after });
  saveCart(cart);
  toast(`${after - before}개를 장바구니에 담았습니다. <a href="#/cart">장바구니 보기</a>`);
}

/* =====================================================================
   6. 화면 그리기
   ===================================================================== */
const link = (cat, q) => "#/products" + (cat || q ? "?" + new URLSearchParams({ ...(cat && { cat }), ...(q && { q }) }) : "");

function renderHeader() {
  const user = currentUser();
  const count = getCart().reduce((n, c) => n + c.qty, 0);
  $("#userMenu").innerHTML =
    (user ? `<a href="#/mypage">마이페이지</a><a class="logout" href="#/logout">로그아웃</a>`
          : `<a href="#/login">로그인</a><a class="logout" href="#/signup">회원가입</a>`) +
    `<a href="#/cart">장바구니<span class="count">${count}</span></a>`;
}

function renderNav(route) {
  const cat = route.name === "products" ? route.query.get("cat") || "" : null;
  const item = (name, label) => `<li><a href="${esc(link(name))}"${cat === name ? ' aria-current="page"' : ""}>${label}</a></li>`;
  $("#navList").innerHTML = item("", "전체 상품") + CATEGORIES.map((c) => item(c.name, c.name)).join("");
}

function cardHtml(p) {
  const stock = stockOf(p);
  const stockText = stock === 0 ? "품절" : stock <= 5 ? `${stock}개 남음` : "";
  return `<a class="card" href="#/product/${p.id}">
    <img src="${p.image}" width="800" height="800" alt="" loading="lazy">
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.summary)}</p>
    <p class="price">${won(p.price)}</p>
    ${stockText ? `<p class="stock">${stockText}</p>` : ""}
  </a>`;
}

const views = {
  home() {
    $("#homeShelves").innerHTML = CATEGORIES.map((c) => `
      <div class="shelf">
        <div class="shelf-head">
          <h2>${c.name}</h2><p>${c.intro}</p>
          <a class="btn line" href="${esc(link(c.name))}">${c.name} 모두 보기</a>
        </div>
        ${PRODUCTS.filter((p) => p.category === c.name).slice(0, 2).map(cardHtml).join("")}
      </div>`).join("");
    $("#gradeIntro").textContent = `가입하면 바로 ${point(JOIN_POINTS)}를 드리고, 구매할 때마다 등급에 따라 적립합니다. 1P는 1원으로 씁니다.`;
    $("#gradeRows").innerHTML = GRADES.map((g) => `<tr><td>${g.name}</td><td>${g.minSpent ? won(g.minSpent) + " 이상" : "가입 즉시"}</td><td>${g.rate}%</td></tr>`).join("");
    return "조립컴퓨터와 주변기기";
  },

  products(route) {
    const cat = route.query.get("cat") || "";
    const q = (route.query.get("q") || "").trim();
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = PRODUCTS.filter((p) => {
      const text = [p.name, p.category, p.summary, p.desc, ...p.specs.flat()].join(" ").toLowerCase();
      return (!cat || p.category === cat) && words.every((w) => text.includes(w));
    });
    const sort = $("#sortSelect").value;
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);

    const title = q ? `'${q}' 검색 결과` : cat || "전체 상품";
    $("#listTitle").textContent = title;
    $("#filters").innerHTML = ["", ...CATEGORIES.map((c) => c.name)].map((name) =>
      `<a href="${esc(link(name, q))}"${name === cat ? ' aria-current="true"' : ""}>${name || "전체"}</a>`).join("");
    $("#listCount").textContent = `상품 ${list.length}개`;
    $("#productGrid").innerHTML = list.map(cardHtml).join("");
    if (!list.length) {
      $("#productGrid").innerHTML = "";
      $("#listCount").innerHTML = `조건에 맞는 상품이 없습니다. 검색어를 줄이거나 <a href="#/products">전체 상품</a>을 살펴보세요.`;
    }
    return title;
  },

  product(route) {
    const p = findProduct(route.id);
    const box = $("#view-product");
    if (!p) {
      box.innerHTML = `<div class="empty"><h1>상품을 찾을 수 없습니다</h1><p>주소가 바뀌었거나 없는 상품입니다.</p><a class="btn" href="#/products">전체 상품 보기</a></div>`;
      return "상품 없음";
    }
    const stock = stockOf(p);
    const user = currentUser();
    const grade = gradeOf(user);
    box.innerHTML = `
      <a class="back" href="${esc(link(p.category))}">${p.category} 목록</a>
      <div class="detail">
        <img src="${p.image}" width="800" height="800" alt="${esc(p.name)}">
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="desc">${esc(p.desc)}</p>
          <p class="price">${won(p.price)}</p>
          <p class="muted">${user ? `${grade.name} 등급 ${grade.rate}%` : `회원 구매 시 ${grade.rate}%부터`} 적립, 1개 구매 시 ${point(earnFor(p.price, grade))}</p>
          <dl class="spec">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
            <div><dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></div></dl>
          <div class="buy-row">
            ${qtyHtml(1, stock, p)}
            <strong id="detailSum">${won(p.price)}</strong>
          </div>
          <div class="buy-buttons">
            <button class="btn line" type="button" data-act="add" ${stock ? "" : "disabled"}>장바구니 담기</button>
            <button class="btn" type="button" data-act="buy" ${stock ? "" : "disabled"}>${stock ? "바로 구매" : "품절"}</button>
          </div>
        </div>
      </div>`;
    const input = $(".qty input", box);
    const setQty = (v) => {
      input.value = toQty(v, Math.max(1, stock));
      const [minus, plus] = box.querySelectorAll(".qty button");
      minus.disabled = !stock || +input.value <= 1;
      plus.disabled = +input.value >= stock;
      $("#detailSum").textContent = won(p.price * input.value);
    };
    input.disabled = !stock;
    setQty(1);
    input.onchange = () => setQty(input.value);
    box.querySelectorAll(".qty button").forEach((b) => (b.onclick = () => setQty(+input.value + Number(b.dataset.step))));
    $("[data-act=add]", box).onclick = () => { setQty(input.value); addToCart(p.id, +input.value); };
    $("[data-act=buy]", box).onclick = () => { setQty(input.value); go(`#/checkout?buy=${p.id}&qty=${input.value}`); };
    return p.name;
  },

  cart() {
    const cart = getCart();
    const box = $("#cartBody");
    if (!cart.length) {
      box.innerHTML = `<div class="empty"><p>아직 담은 상품이 없습니다.</p><a class="btn" href="#/products">상품 보러 가기</a></div>`;
      return "장바구니";
    }
    const user = currentUser();
    const total = sumOf(cart);
    box.innerHTML = `<div class="two-col">
      <ul class="cart-list">${cart.map((c) => {
        const p = findProduct(c.productId);
        return `<li class="cart-item" data-id="${p.id}">
          <img src="${p.image}" width="112" height="112" alt="">
          <div class="info"><a class="name" href="#/product/${p.id}">${esc(p.name)}</a><p class="muted">${won(p.price)}</p></div>
          ${qtyHtml(c.qty, stockOf(p), p)}
          <div class="side"><strong>${won(p.price * c.qty)}</strong><button class="text-btn" type="button" data-act="remove" aria-label="${esc(p.name)} 삭제">삭제</button></div>
        </li>`;
      }).join("")}</ul>
      <aside class="summary">
        <h2>합계</h2>
        <dl>
          <div><dt>상품 수량</dt><dd>${cart.reduce((n, c) => n + c.qty, 0)}개</dd></div>
          <div><dt>적립 예정</dt><dd>${user ? point(earnFor(total, gradeOf(user))) : "로그인 후 적립"}</dd></div>
          <div class="total"><dt>합계 금액</dt><dd id="cartTotal">${won(total)}</dd></div>
        </dl>
        <a class="btn full" href="#/checkout">주문하기</a>
      </aside></div>`;

    const update = (id, qty, focus) => {
      saveCart(getCart().map((c) => (c.productId === id ? { ...c, qty: toQty(qty, stockOf(findProduct(id))) } : c)));
      views.cart();
      const again = $(`[data-id="${id}"] ${focus}`, box);
      if (again) (again.disabled ? $(`[data-id="${id}"] input`, box) : again).focus();
    };
    box.querySelectorAll(".cart-item").forEach((row) => {
      const id = Number(row.dataset.id);
      const input = $("input", row);
      input.onchange = () => update(id, input.value, "input");
      row.querySelectorAll(".qty button").forEach((b) => (b.onclick = () => update(id, +input.value + Number(b.dataset.step), `[data-step="${b.dataset.step}"]`)));
      $("[data-act=remove]", row).onclick = () => {
        saveCart(getCart().filter((c) => c.productId !== id));
        views.cart();
        $("#main").focus({ preventScroll: true });
        toast("장바구니에서 삭제했습니다.");
      };
    });
    return "장바구니";
  },

  checkout(route) {
    const user = currentUser();
    const items = checkoutItems(route);
    if (!items.length) { go("#/cart", true); return ""; }
    const form = $("#checkoutForm");
    form.reset();
    form.receiver.value = user.name;
    $("#checkoutError").textContent = "";
    $("#havePoints").textContent = point(user.points);
    $("#checkoutItems").innerHTML = items.map((c) => {
      const p = findProduct(c.productId);
      return `<li><span>${esc(p.name)} ${c.qty}개</span><span>${won(p.price * c.qty)}</span></li>`;
    }).join("");
    renderSums(items);
    return "체험 결제";
  },

  complete(route) {
    const user = currentUser();
    const order = ordersOf(user).find((o) => o.id === route.id);
    if (!order) { go("#/mypage", true); return ""; }
    const grade = gradeOf(user);
    $("#view-complete").innerHTML = `
      <h1>주문을 남겼습니다</h1>
      <p class="muted">주문번호 ${order.id}</p>
      <div class="summary">
        <ul class="mini-list">${order.items.map((i) => `<li><span>${esc(i.name)} ${i.qty}개</span><span>${won(i.price * i.qty)}</span></li>`).join("")}</ul>
        <dl>
          <div><dt>사용 포인트</dt><dd>${point(order.usedPoints)}</dd></div>
          <div class="total"><dt>체험 결제 금액</dt><dd>${won(order.paid)}</dd></div>
          <div><dt>적립 포인트 (${order.gradeName} ${order.rate}%)</dt><dd>${point(order.earnedPoints)}</dd></div>
        </dl>
      </div>
      ${grade.name !== order.gradeName ? `<p class="notice">회원 등급이 올랐습니다. 새 등급은 ${grade.name}이고, 다음 구매부터 ${grade.rate}%를 적립합니다.</p>` : ""}
      <div class="done-buttons"><a class="btn line" href="#/products">상품 더 보기</a><a class="btn" href="#/mypage">주문 내역 보기</a></div>`;
    return "주문 완료";
  },

  login(route) { return authView("login", route); },
  signup(route) {
    $("#signupNotice").textContent = `가입하면 ${point(JOIN_POINTS)}를 바로 드립니다.`;
    return authView("signup", route);
  },

  mypage() {
    const user = currentUser();
    const orders = ordersOf(user);
    const logs = db.load("points", []).filter((l) => l.userId === user.id);
    const spent = spentOf(user);
    const grade = gradeFor(spent);
    const next = GRADES.find((g) => g.minSpent > spent);
    $("#view-mypage").innerHTML = `
      <div class="my-head"><h1>${esc(user.name)}님</h1><a class="btn line" href="#/logout">로그아웃</a></div>
      <dl class="member">
        <div><dt>회원 등급</dt><dd id="myGrade">${grade.name} (${grade.rate}% 적립)</dd></div>
        <div><dt>보유 포인트</dt><dd id="myPoints">${point(user.points)}</dd></div>
        <div class="wide"><dt>누적 구매금액</dt><dd id="mySpent">${won(spent)}</dd></div>
        <p>${next ? `${won(next.minSpent - spent)} 더 구매하면 ${next.name} 등급이 되어 ${next.rate}%를 적립합니다.` : "가장 높은 등급입니다."}</p>
      </dl>
      <div class="my-cols">
        <div>
          <h2>주문 내역</h2>
          <div class="order-list">${orders.length ? orders.map((o) => `
            <article class="order">
              <header><strong>${dateText(o.date)}</strong><span class="muted">주문번호 ${o.id}</span></header>
              <ul>${o.items.map((i) => `<li><span>${esc(i.name)} ${i.qty}개</span><span>${won(i.price * i.qty)}</span></li>`).join("")}</ul>
              <p class="pay">${esc(o.method)} ${won(o.paid)}${o.usedPoints ? `, 포인트 ${point(o.usedPoints)} 사용` : ""}</p>
              <p class="muted">받는 사람 ${esc(o.receiver)}, ${esc(o.address)}</p>
            </article>`).join("") : `<p class="pad">아직 주문이 없습니다. <a href="#/products">상품 보러 가기</a></p>`}</div>
        </div>
        <div>
          <h2>포인트 내역</h2>
          <ul class="point-list">${logs.map((l) => `<li><span>${esc(l.reason)}<small>${dateText(l.date)}</small></span><strong>${l.amount > 0 ? "+" : ""}${point(l.amount)}</strong></li>`).join("")}</ul>
        </div>
      </div>`;
    return "마이페이지";
  }
};

function qtyHtml(qty, max, p) {
  return `<div class="qty" role="group" aria-label="${esc(p.name)} 수량">
    <button type="button" data-step="-1" aria-label="수량 줄이기" ${qty <= 1 ? "disabled" : ""}>−</button>
    <input inputmode="numeric" value="${qty}" maxlength="3" aria-label="수량">
    <button type="button" data-step="1" aria-label="수량 늘리기" ${qty >= max ? "disabled" : ""}>+</button>
  </div>`;
}

/* =====================================================================
   7. 회원가입 · 로그인
   ===================================================================== */
// 로그인 뒤 돌아갈 주소. 우리 쇼핑몰 안의 주소만 허용합니다.
function nextUrl(route) {
  const next = route.query.get("next") || "";
  return next.startsWith("#/") ? next : "";
}
function authView(name, route) {
  if (currentUser()) { go("#/mypage", true); return ""; }
  const next = nextUrl(route);
  const tail = next ? "?" + new URLSearchParams({ next }) : "";
  $("#toSignup").href = "#/signup" + tail;
  $("#toLogin").href = "#/login" + tail;
  const form = $(`#${name}Form`);
  form.reset();
  $(".error", form).textContent = "";
  return name === "login" ? "로그인" : "회원가입";
}
function showError(form, message, field) {
  $(".error", form).textContent = message;
  if (field) form.elements[field].focus();
}

$("#signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  if (!name) return showError(form, "이름을 입력하세요.", "name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError(form, "이메일을 name@example.com 형태로 입력하세요.", "email");
  if (password.length < 8) return showError(form, "비밀번호를 8자 이상 입력하세요.", "password");
  if (password !== form.elements.password2.value) return showError(form, "비밀번호 확인이 비밀번호와 다릅니다.", "password2");
  if (!window.crypto || !crypto.subtle) return showError(form, "이 주소에서는 가입할 수 없습니다. https 로 시작하는 주소로 접속하세요.");

  const button = $("button[type=submit]", form);
  button.disabled = true;
  try {
    const salt = newId();
    const passwordHash = await hashPassword(password, salt);
    const users = db.load("users", []);
    if (users.some((u) => u.email === email)) return showError(form, "이미 가입한 이메일입니다. 로그인하세요.", "email");
    const user = { id: newId(), name, email, salt, passwordHash, points: 0, joinedAt: new Date().toISOString() };
    db.save("users", [...users, user]);
    changePoints(user.id, JOIN_POINTS, "회원가입 축하");
    startSession(user);
    go(nextUrl(parseRoute()) || "#/mypage", true);
    toast(`${esc(name)}님, 가입 축하 포인트 ${point(JOIN_POINTS)}를 드렸습니다.`);
  } finally { button.disabled = false; }
});

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  if (!email) return showError(form, "이메일을 입력하세요.", "email");
  if (!password) return showError(form, "비밀번호를 입력하세요.", "password");
  if (!window.crypto || !crypto.subtle) return showError(form, "이 주소에서는 로그인할 수 없습니다. https 로 시작하는 주소로 접속하세요.");
  const user = db.load("users", []).find((u) => u.email === email);
  if (!user || (await hashPassword(password, user.salt)) !== user.passwordHash) return showError(form, "이메일 또는 비밀번호가 맞지 않습니다.", "password");
  startSession(user);
  go(nextUrl(parseRoute()) || "#/", true);
  toast(`${esc(user.name)}님, 로그인했습니다.`);
});

/* =====================================================================
   8. 체험 결제 (실제 결제 없음, 주문 내역만 저장)
   ===================================================================== */
// '바로 구매'면 그 상품만, 아니면 장바구니 전체를 결제합니다.
function checkoutItems(route) {
  if (!route.query.has("buy")) return getCart();
  const p = findProduct(route.query.get("buy"));
  return p && stockOf(p) ? [{ productId: p.id, qty: toQty(route.query.get("qty"), stockOf(p)) }] : [];
}
function readPoints(items) {
  const typed = Number($("#usePoints").value.replace(/,/g, "").trim() || 0);
  const max = Math.min(currentUser().points, sumOf(items));
  return { typed, max, ok: Number.isInteger(typed) && typed >= 0 && typed <= max };
}
function renderSums(items) {
  const total = sumOf(items);
  const { typed, ok } = readPoints(items);
  const used = ok ? typed : 0;
  const grade = gradeOf(currentUser());
  $("#checkoutSums").innerHTML = `
    <div><dt>상품 금액</dt><dd>${won(total)}</dd></div>
    <div><dt>포인트 사용</dt><dd>${used ? "-" : ""}${point(used)}</dd></div>
    <div><dt>적립 예정 (${grade.name} ${grade.rate}%)</dt><dd>${point(earnFor(total - used, grade))}</dd></div>
    <div class="total"><dt>결제 금액</dt><dd>${won(total - used)}</dd></div>`;
}
$("#usePoints").addEventListener("input", () => {
  const items = checkoutItems(parseRoute());
  const { max, ok } = readPoints(items);
  $("#checkoutError").textContent = ok ? "" : `포인트는 0부터 ${point(max)}까지 숫자로 입력하세요.`;
  renderSums(items);
});
$("#useAllPoints").addEventListener("click", () => {
  const items = checkoutItems(parseRoute());
  $("#usePoints").value = readPoints(items).max;
  $("#checkoutError").textContent = "";
  renderSums(items);
});
$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const route = parseRoute();
  const user = currentUser();
  if (!user) return go("#/login?" + new URLSearchParams({ next: location.hash }));
  const items = checkoutItems(route);
  if (!items.length) return go("#/cart", true);
  const receiver = form.receiver.value.trim(), phone = form.phone.value.trim(), address = form.address.value.trim();
  if (!receiver) return showError(form, "받는 사람 이름을 입력하세요.", "receiver");
  if (!/^01\d-?\d{3,4}-?\d{4}$/.test(phone)) return showError(form, "휴대전화 번호를 010-0000-0000 형태로 입력하세요.", "phone");
  if (!address) return showError(form, "주소를 입력하세요.", "address");
  const { typed: usedPoints, max, ok } = readPoints(items);
  if (!ok) return showError(form, `포인트는 0부터 ${point(max)}까지 숫자로 입력하세요.`, "usePoints");

  const total = sumOf(items);
  const paid = total - usedPoints;
  const grade = gradeOf(user); // 이번 주문은 주문 전 등급으로 적립
  const now = new Date();
  const day = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const order = {
    id: `CT${day}-${newId().slice(-5).toUpperCase()}`, userId: user.id, date: now.toISOString(),
    items: items.map((c) => { const p = findProduct(c.productId); return { productId: p.id, name: p.name, price: p.price, qty: c.qty }; }),
    total, usedPoints, paid, earnedPoints: earnFor(paid, grade), gradeName: grade.name, rate: grade.rate,
    receiver, phone, address, method: form.elements.method.value
  };

  db.save("orders", [order, ...db.load("orders", [])]);
  if (usedPoints) changePoints(user.id, -usedPoints, "주문에 사용");
  if (order.earnedPoints) changePoints(user.id, order.earnedPoints, `구매 적립 (${grade.name} ${grade.rate}%)`);
  const sold = db.load("sold", {});
  items.forEach((c) => (sold[c.productId] = (sold[c.productId] || 0) + c.qty));
  db.save("sold", sold);
  if (!route.query.has("buy")) saveCart([]);
  go("#/complete/" + order.id, true);
});

/* =====================================================================
   9. 첫 화면 슬라이드
   ===================================================================== */
const slides = [...document.querySelectorAll(".slide")];
let slideNow = 0, slideTimer = null, slidePaused = false;

$("#slideControl").innerHTML = slides.map((_, i) => `<button class="dot" type="button" aria-label="${i + 1}번째 사진 보기"></button>`).join("") +
  `<button class="pause" type="button">멈춤</button>`;

function showSlide(i) {
  slideNow = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("is-on", n === slideNow));
  document.querySelectorAll(".dot").forEach((d, n) => n === slideNow ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
}
function runSlides(on) {
  clearInterval(slideTimer);
  if (on && !slidePaused) slideTimer = setInterval(() => showSlide(slideNow + 1), SLIDE_SECONDS * 1000);
}
document.querySelectorAll(".dot").forEach((d, i) => d.addEventListener("click", () => { showSlide(i); runSlides(true); }));
$(".pause").addEventListener("click", (e) => {
  slidePaused = !slidePaused;
  e.target.textContent = slidePaused ? "재생" : "멈춤";
  runSlides(true);
});
showSlide(0);

/* =====================================================================
   10. 주소(#/...)에 따라 화면 바꾸기
   ===================================================================== */
function parseRoute() {
  const [path, search = ""] = location.hash.replace(/^#\/?/, "").split(/\?(.*)/s);
  const [name, id] = path.split("/");
  return { name: name || "home", id, query: new URLSearchParams(search) };
}
function go(hash, replace) {
  if (location.hash === hash) return render();
  if (replace) location.replace(hash); else location.hash = hash;
}
function render() {
  const route = parseRoute();
  if (route.name === "logout") return currentUser() ? logout() : go("#/", true);
  if (!Object.hasOwn(views, route.name)) return go("#/", true);
  // 회원만 볼 수 있는 화면
  if (["checkout", "mypage", "complete"].includes(route.name) && !currentUser()) {
    return go("#/login?" + new URLSearchParams({ next: location.hash }), true);
  }
  const title = views[route.name](route);
  if (!title) return; // 다른 화면으로 옮겨 가는 중
  document.title = `${title} | 컴트루`;
  document.querySelectorAll(".view").forEach((v) => (v.hidden = v.id !== "view-" + route.name));
  renderHeader();
  renderNav(route);
  $("#searchInput").value = route.name === "products" ? route.query.get("q") || "" : "";
  openMenu(false);
  runSlides(route.name === "home");
  if (route.name === "cart") $("#toast").classList.remove("is-on"); // 합계를 가리지 않게
}
function openMenu(open) {
  $("#nav").classList.toggle("is-open", open);
  $("#navToggle").setAttribute("aria-expanded", String(open));
}

$("#toast").addEventListener("click", () => $("#toast").classList.remove("is-on"));
$("#navToggle").addEventListener("click", () => openMenu(!$("#nav").classList.contains("is-open")));
$("#skipLink").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });
$("#sortSelect").addEventListener("change", () => views.products(parseRoute()));
$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#searchInput").blur();
  go(link("", $("#searchInput").value.trim()));
});
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
  $("#main").focus({ preventScroll: true });
});
render();
