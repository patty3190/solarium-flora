/* 日光室 SOLARIUM — shared logic: i18n, header/footer, products, cart */
(() => {
  const IMG = (id) => `assets/img/${id}.jpg`;

  /* ---------------- Products ---------------- */
  const PRODUCTS = [
    { id: "SL-B01", img: "1561181286-d3fee7d55364", cat: "bouquet", price: 1280,
      zh: "晨光 · 鬱金香瓶花", en: "Morning Tulip", stem: "45CM", life: "6D", tone: "4000K" },
    { id: "SL-B02", img: "1676964470263-844480a6dfab", cat: "bouquet", price: 2280, badge: "BEST",
      zh: "柔光 · 洋牡丹瓶花", en: "Soft-light Ranunculus", stem: "40CM", life: "6D", tone: "3600K" },
    { id: "SL-B03", img: "1533616688419-b7a585564566", cat: "bouquet", price: 1880,
      zh: "餘燼 · 季節混搭", en: "Ember Seasonal", stem: "50CM", life: "7D", tone: "2700K" },
    { id: "SL-B04", img: "1713191352960-911f277876a7", cat: "bouquet", price: 980,
      zh: "薄霧 · 粉白小品", en: "Pale Mist Posy", stem: "30CM", life: "6D", tone: "4200K" },
    { id: "SL-B05", img: "1643573573740-79fc85a1a2e4", cat: "bouquet", price: 1380,
      zh: "午後 · 黃鬱金香", en: "Afternoon Tulips", stem: "45CM", life: "6D", tone: "3500K" },
    { id: "SL-B06", img: "1685181617907-d20b241ae453", cat: "bouquet", price: 1180, badge: "NEW",
      zh: "微風 · 香豌豆", en: "Sweet Pea Breeze", stem: "35CM", life: "5D", tone: "4300K" },
    { id: "SL-B07", img: "1674599024837-0f75765a9a3d", cat: "bouquet", price: 1080,
      zh: "秋光 · 波斯菊", en: "Autumn Cosmos", stem: "50CM", life: "5D", tone: "3800K" },
    { id: "SL-B08", img: "1709478300096-6486c1c435d9", cat: "bouquet", price: 1580,
      zh: "莓果 · 紅白瓶花", en: "Berry & Cream", stem: "40CM", life: "7D", tone: "3300K" },
    { id: "SL-B09", img: "1689877164442-acc926e4b564", cat: "bouquet", price: 2880,
      zh: "花漾 · 粉色大瓶花", en: "Blush Grand", stem: "60CM", life: "7D", tone: "3400K" },
    { id: "SL-B10", img: "1710508343577-10e151ef1b19", cat: "bouquet", price: 880, badge: "NEW",
      zh: "初春 · 黃水仙", en: "Early Daffodil", stem: "40CM", life: "5D", tone: "4000K" },
    { id: "SL-B11", img: "1707999051327-4555c896a8d7", cat: "bouquet", price: 1980,
      zh: "赤焰 · 紅玫瑰瓶花", en: "Ember Roses", stem: "55CM", life: "8D", tone: "2800K" },
    { id: "SL-B12", img: "1593624212548-d1aaa54d8057", cat: "bouquet", price: 1480,
      zh: "純白 · 白色瓶花", en: "Pure White", stem: "40CM", life: "7D", tone: "5000K" },
    { id: "SL-B13", img: "1776579410919-ef40d3427f22", cat: "bouquet", price: 1680,
      zh: "暮紫 · 丁香花壺", en: "Lilac Pitcher", stem: "45CM", life: "5D", tone: "3600K" },
    { id: "SL-B14", img: "1689884094211-890b3f45a425", cat: "bouquet", price: 2480, badge: "BEST",
      zh: "盛放 · 粉芍藥", en: "Peony Bloom", stem: "40CM", life: "6D", tone: "3400K" },
    { id: "SL-B15", img: "1645203456945-5090c1fe42ed", cat: "bouquet", price: 1480,
      zh: "橘光 · 鸚鵡鬱金香", en: "Parrot Tulip", stem: "45CM", life: "6D", tone: "3000K" },
    { id: "SL-S01", img: "1518895949257-7621c3c786d7", cat: "stem", price: 580,
      zh: "斜光 · 單枝玫瑰", en: "Slant-light Rose", stem: "55CM", life: "8D", tone: "2900K" },
    { id: "SL-S02", img: "1525310072745-f49212b5ac6d", cat: "stem", price: 480,
      zh: "留白 · 鳶尾習作", en: "Iris Study", stem: "65CM", life: "5D", tone: "5000K" },
    { id: "SL-S03", img: "1526998482116-b73831d363fc", cat: "stem", price: 520,
      zh: "素白 · 白玫瑰", en: "White Rose", stem: "50CM", life: "8D", tone: "5200K" },
    { id: "SL-S04", img: "1661477403306-511f5409228d", cat: "stem", price: 460, badge: "NEW",
      zh: "靛藍 · 單枝藍花", en: "Indigo Stem", stem: "40CM", life: "6D", tone: "5500K" },
    { id: "SL-S05", img: "1691600351161-46cf07eda7a7", cat: "stem", price: 420,
      zh: "晨粉 · 單枝粉花", en: "Pink Dawn", stem: "45CM", life: "6D", tone: "4200K" },
    { id: "SL-S06", img: "1538341460135-a5e67bcc6d20", cat: "stem", price: 380,
      zh: "奶油 · 非洲菊", en: "Cream Gerbera", stem: "45CM", life: "7D", tone: "3800K" },
    { id: "SL-S07", img: "1778409617614-d71059195d67", cat: "stem", price: 360,
      zh: "柔粉 · 康乃馨", en: "Blush Carnation", stem: "50CM", life: "10D", tone: "4000K" },
    { id: "SL-S08", img: "1707139171015-082f8f6edefb", cat: "stem", price: 380,
      zh: "蜜桃 · 粉色單枝", en: "Peach Stem", stem: "45CM", life: "8D", tone: "3500K" },
    { id: "SL-S09", img: "1635411110367-b3c9863c7078", cat: "stem", price: 320, badge: "NEW",
      zh: "金球 · 金杖球", en: "Billy Button", stem: "50CM", life: "14D", tone: "3200K" },
    { id: "SL-S10", img: "1778409556507-a5da4d1cf220", cat: "stem", price: 520,
      zh: "線條 · 海芋", en: "Calla Line", stem: "60CM", life: "9D", tone: "5000K" },
    { id: "SL-S11", img: "1681053205341-6b915e4e16cd", cat: "stem", price: 580, badge: "BEST",
      zh: "熾紅 · 單枝紅玫瑰", en: "Red Single", stem: "55CM", life: "8D", tone: "2700K" },
    { id: "SL-S12", img: "1574665287835-2dd4ee794a95", cat: "stem", price: 400,
      zh: "青白 · 綠白單枝", en: "Green-white Stem", stem: "45CM", life: "7D", tone: "5400K" },
    { id: "SL-W01", img: "1631416877446-d000f355d280", cat: "wrap", price: 1680, badge: "NEW",
      zh: "夏至 · 向日葵紙袋束", en: "Solstice Sunflower", stem: "60CM", life: "7D", tone: "3400K" },
    { id: "SL-W02", img: "1689085055401-2e6a7268d6ca", cat: "wrap", price: 1480,
      zh: "晨霧 · 洋桔梗手綁", en: "Mist Lisianthus", stem: "45CM", life: "8D", tone: "4200K" },
    { id: "SL-W03", img: "1710505235775-fe00c617d95a", cat: "wrap", price: 2680,
      zh: "赤陽 · 紅玫瑰紙包", en: "Red Sun Roses", stem: "50CM", life: "7D", tone: "2600K" },
    { id: "SL-W04", img: "1523693916903-027d144a2b7d", cat: "wrap", price: 1980,
      zh: "甜霜 · 粉白玫瑰束", en: "Sugar Frost Roses", stem: "45CM", life: "7D", tone: "4000K" },
    { id: "SL-W05", img: "1615385639736-362b69696227", cat: "wrap", price: 1380,
      zh: "紅磚 · 鬱金香紙包", en: "Brick Tulips", stem: "40CM", life: "6D", tone: "3100K" },
    { id: "SL-W06", img: "1680563094046-5d846e2c59d1", cat: "wrap", price: 1680,
      zh: "薰紫 · 粉紫花束", en: "Lavender Haze", stem: "40CM", life: "6D", tone: "4400K" },
    { id: "SL-W07", img: "1602136303098-f5aa2b9c9df9", cat: "wrap", price: 1780,
      zh: "蜜柑 · 繽紛花束", en: "Tangerine Medley", stem: "45CM", life: "6D", tone: "3300K" },
    { id: "SL-W08", img: "1579198314865-955573957799", cat: "wrap", price: 1580, badge: "BEST",
      zh: "秋日 · 大理花紙包", en: "Autumn Dahlia", stem: "45CM", life: "6D", tone: "2900K" },
  ];

  /* ---------------- i18n ---------------- */
  const I18N = {
    zh: {
      "nav.shop": "全部花禮", "nav.collections": "系列", "nav.lab": "花藝實驗室", "nav.subscribe": "定期訂閱", "nav.story": "品牌故事", "nav.contact": "聯絡我們",
      "cart": "購物車",
      "hero.eyebrow": "Floral Lab · Taipei",
      "hero.title": "把一天裡<br>最好的<em>光</em>，<br>留在花裡。",
      "hero.lead": "日光室是一間以「光」為設計語言的花藝工作室。我們依照每一款花材的色溫與光線角度配花，用溫控冷鏈與數據追蹤，讓每一束花在你手中，都是剛剛好的樣子。",
      "hero.en": "Keep the best light of the day — in bloom.",
      "hero.cta1": "選購花禮", "hero.cta2": "認識花藝實驗室",
      "hero.s1": "Cold Chain", "hero.s2": "Same-day", "hero.s3": "Vase Life",
      "ro.time": "Local Time · Taipei", "ro.golden": "Golden Hour",
      "ro.now": "NOW · 正在發生", "ro.in": "IN", "ro.tomorrow": "TOMORROW · 明日",
      "ticker": ["Same-day delivery · 台北當日配送", "Hand-tied in Taipei · 台北手作", "4°C cold chain · 全程溫控", "Free shipping over NT$2,000 · 滿額免運", "Seasonal stems · 當季花材"],
      "col.eyebrow": "Collections", "col.title": "三種，與光相處的方式", "col.desc": "從一整束的熱烈，到一枝花的安靜。依照你想要的光線與心情挑選。",
      "col.1": "日常花束", "col.2": "單枝花器", "col.3": "定期訂閱",
      "shop.eyebrow": "New Arrivals", "shop.title": "新品到貨", "shop.desc": "每週二、五清晨到貨，依當季光線重新配色。數量有限，售完即止。",
      "f.all": "全部 All", "f.bouquet": "花束 Bouquet", "f.stem": "單枝 Stem", "f.wrap": "紙包 Wrapped",
      "add": "加入購物車", "more": "看更多花禮", "less": "收合", "showing": "顯示 {a} / {b} 款", "spec.stem": "Stem", "spec.life": "Life", "spec.tone": "Tone",
      "lab.eyebrow": "The Lab · Process", "lab.title": "每一束花，都有一份數據履歷", "lab.desc": "我們把花藝當作一門精準的工藝 —— 溫度、濕度、時間，全部記錄在案。",
      "lab.1": "產地直選", "lab.1en": "Sourcing", "lab.1p": "與 12 座台灣在地花農合作，清晨 5 點採收，當日進入工作室。",
      "lab.2": "溫控醒花", "lab.2en": "Conditioning", "lab.2p": "4°C 恆溫醒花室靜置 6 小時，讓花莖充分吸水、延長瓶插壽命。",
      "lab.3": "依光配色", "lab.3en": "Arrangement", "lab.3p": "以色溫（K）為單位設計配色，讓花束在你家的光線下最好看。",
      "lab.4": "即時配送", "lab.4en": "Delivery", "lab.4p": "保冷箱配送並提供即時追蹤，從工作室到你手上平均 3 小時。",
      "sub.eyebrow": "Subscription", "sub.title": "讓陽光，<br>定期抵達你的桌上。", "sub.desc": "由花藝師依當季光線為你挑選，每次都不一樣。隨時可暫停或取消，首次訂閱享 85 折。",
      "sub.cta": "開始訂閱",
      "plan.1": "單人桌花", "plan.1d": "適合書桌、玄關的小型瓶花",
      "plan.2": "客廳花束", "plan.2d": "中型手綁花束，附玻璃花器",
      "plan.3": "空間花藝", "plan.3d": "商業空間、工作室的大型陳設",
      "per": "/ 次",
      "story.eyebrow": "Our Story", "story.title": "我們不賣「可愛」，<br>我們記錄光。",
      "story.p1": "日光室成立於 2026 年，起點是一間朝西的老公寓。每到下午四點，陽光會斜斜地穿過窗台，把桌上的花照成琥珀色 —— 那一刻，就是我們想要留住的東西。",
      "story.p2": "我們相信花藝可以很溫暖，也可以很精準。用設計師的眼光選色，用工程師的方式管理每一個環節。",
      "story.s1": "Partner Farms", "story.s2": "Bouquets / Month", "story.s3": "Repeat Rate",
      "ft.brand": "以光為語言的花藝工作室。<br>花束 · 單枝 · 花盒 · 定期訂閱<br>台北當日配送 · 全程溫控冷鏈",
      "ft.shop": "全部花禮", "ft.bouquet": "日常花束", "ft.stem": "單枝花器", "ft.sub": "定期訂閱", "ft.cart": "購物車",
      "ft.story": "品牌故事", "ft.lab": "花藝實驗室", "ft.faq": "常見問題", "ft.care": "照護指南", "ft.privacy": "隱私權政策",
      "ft.hours": "週一至週六 10:00–19:00", "ft.news": "訂閱光線週報", "ft.newsPh": "your@email.com", "ft.join": "JOIN",
      "ft.rights": "日光室 SOLARIUM 版權所有",
      "toast.added": "Added to cart", "toast.view": "查看購物車",
      /* cart page */
      "cart.eyebrow": "Shopping Cart", "cart.title": "購物車",
      "step.1": "購物車", "step.2": "填寫資料與付款", "step.3": "訂單完成",
      "cart.empty": "你的購物車目前是空的", "cart.emptyP": "Your cart is empty — 挑一束今天的光吧。", "cart.browse": "瀏覽花禮",
      "th.item": "Item · 商品", "th.qty": "Qty · 數量", "th.total": "Total · 小計",
      "sum.title": "Order Summary · 訂單摘要", "sum.sub": "商品小計", "sum.ship": "運費", "sum.free": "免運",
      "sum.total": "總計", "sum.meterLeft": "再買 {n} 即享免運", "sum.meterOk": "已達免運門檻 ✓",
      "sum.date": "Delivery Date · 配送日期", "sum.msg": "Card Message · 卡片留言", "sum.msgPh": "寫下想說的話（選填）",
      "sum.checkout": "前往結帳", "sum.note": "SECURE CHECKOUT · 4°C COLD CHAIN",
      "co.title": "收件與付款資訊", "co.desc": "Delivery & payment — 填寫後即完成訂單（此為展示頁面，不會真的送出）。",
      "co.name": "收件人 Name", "co.phone": "電話 Phone", "co.addr": "配送地址 Address", "co.time": "配送時段 Time Slot",
      "co.t1": "上午 10:00–13:00", "co.t2": "下午 13:00–17:00", "co.t3": "傍晚 17:00–20:00 · Golden Hour",
      "co.pay": "付款方式 Payment", "co.p1": "信用卡", "co.p2": "LINE Pay", "co.p3": "Apple Pay",
      "co.back": "← 返回購物車", "co.submit": "確認下單",
      "done.title": "訂單已完成", "done.desc": "Order confirmed. 花藝師將在配送日清晨為你挑選花材，出貨時會傳送追蹤連結給你。",
      "done.cta": "繼續選購", "you.like": "你可能也喜歡",
    },
    en: {
      "nav.shop": "Shop", "nav.collections": "Collections", "nav.lab": "The Lab", "nav.subscribe": "Subscribe", "nav.story": "Story", "nav.contact": "Contact",
      "cart": "Cart",
      "hero.eyebrow": "Floral Lab · Taipei",
      "hero.title": "Keep the best<br><em>light</em> of the day<br>— in bloom.",
      "hero.lead": "Solarium is a floral studio that designs with light. Every stem is matched by colour temperature and angle of light, then handled through a monitored cold chain — so each bouquet reaches you exactly as intended.",
      "hero.en": "把一天裡最好的光，留在花裡。",
      "hero.cta1": "Shop Flowers", "hero.cta2": "Inside the Lab",
      "hero.s1": "Cold Chain", "hero.s2": "Same-day", "hero.s3": "Vase Life",
      "ro.time": "Local Time · Taipei", "ro.golden": "Golden Hour",
      "ro.now": "NOW · HAPPENING", "ro.in": "IN", "ro.tomorrow": "TOMORROW",
      "ticker": ["Same-day delivery in Taipei", "Hand-tied in our studio", "4°C cold chain, end to end", "Free shipping over NT$2,000", "Seasonal stems only"],
      "col.eyebrow": "Collections", "col.title": "Three ways to live with light", "col.desc": "From the warmth of a full bouquet to the quiet of a single stem — choose by the light and mood you want.",
      "col.1": "Everyday Bouquets", "col.2": "Single Stems", "col.3": "Subscription",
      "shop.eyebrow": "New Arrivals", "shop.title": "Fresh This Week", "shop.desc": "Stems arrive every Tuesday and Friday at dawn, re-coloured for the season's light. Limited runs.",
      "f.all": "All", "f.bouquet": "Bouquet", "f.stem": "Stem", "f.wrap": "Wrapped",
      "add": "Add to cart", "more": "Load more", "less": "Show less", "showing": "Showing {a} of {b}", "spec.stem": "Stem", "spec.life": "Life", "spec.tone": "Tone",
      "lab.eyebrow": "The Lab · Process", "lab.title": "Every bouquet comes with a data trail", "lab.desc": "We treat floristry as a precise craft — temperature, humidity and time, all on record.",
      "lab.1": "Sourcing", "lab.1en": "產地直選", "lab.1p": "Twelve partner farms across Taiwan. Harvested at 5 a.m., in our studio the same day.",
      "lab.2": "Conditioning", "lab.2en": "溫控醒花", "lab.2p": "Six hours in a 4°C conditioning room so stems hydrate fully and last longer in the vase.",
      "lab.3": "Arrangement", "lab.3en": "依光配色", "lab.3p": "Palettes are designed in Kelvin — built to look their best in the light of your home.",
      "lab.4": "Delivery", "lab.4en": "即時配送", "lab.4p": "Insulated boxes with live tracking. Studio to doorstep in about three hours.",
      "sub.eyebrow": "Subscription", "sub.title": "Let the sunlight<br>arrive on schedule.", "sub.desc": "Picked by our florists for the light of the season — different every time. Pause or cancel anytime. 15% off your first delivery.",
      "sub.cta": "Start Subscription",
      "plan.1": "Desk", "plan.1d": "A small vase for a desk or entryway",
      "plan.2": "Living Room", "plan.2d": "Medium hand-tied bouquet with glass vase",
      "plan.3": "Space", "plan.3d": "Large installations for studios & shops",
      "per": "/ delivery",
      "story.eyebrow": "Our Story", "story.title": "We don't do “cute”.<br>We record light.",
      "story.p1": "Solarium began in 2026 in a west-facing apartment. Every day at four, the sun would slant across the windowsill and turn the flowers on the table amber. That moment is what we set out to keep.",
      "story.p2": "We believe floristry can be warm and precise at once — colour chosen with a designer's eye, every step managed like an engineer would.",
      "story.s1": "Partner Farms", "story.s2": "Bouquets / Month", "story.s3": "Repeat Rate",
      "ft.brand": "A floral studio that speaks in light.<br>Bouquets · Stems · Boxes · Subscription<br>Same-day in Taipei · Cold chain throughout",
      "ft.shop": "All Flowers", "ft.bouquet": "Bouquets", "ft.stem": "Single Stems", "ft.sub": "Subscription", "ft.cart": "Cart",
      "ft.story": "Our Story", "ft.lab": "The Lab", "ft.faq": "FAQ", "ft.care": "Care Guide", "ft.privacy": "Privacy Policy",
      "ft.hours": "Mon–Sat 10:00–19:00", "ft.news": "The Light Letter, weekly", "ft.newsPh": "your@email.com", "ft.join": "JOIN",
      "ft.rights": "SOLARIUM Floral Lab. All rights reserved.",
      "toast.added": "Added to cart", "toast.view": "View cart",
      "cart.eyebrow": "購物車 · Shopping Cart", "cart.title": "CART",
      "step.1": "Cart", "step.2": "Details & Payment", "step.3": "Complete",
      "cart.empty": "Your cart is empty", "cart.emptyP": "Pick up some of today's light.", "cart.browse": "Browse Flowers",
      "th.item": "Item", "th.qty": "Qty", "th.total": "Total",
      "sum.title": "Order Summary", "sum.sub": "Subtotal", "sum.ship": "Shipping", "sum.free": "Free",
      "sum.total": "Total", "sum.meterLeft": "{n} away from free shipping", "sum.meterOk": "Free shipping unlocked ✓",
      "sum.date": "Delivery Date", "sum.msg": "Card Message", "sum.msgPh": "Write a note (optional)",
      "sum.checkout": "Checkout", "sum.note": "SECURE CHECKOUT · 4°C COLD CHAIN",
      "co.title": "Delivery & Payment", "co.desc": "Fill in the details to place your order (demo page — nothing is actually sent).",
      "co.name": "Recipient", "co.phone": "Phone", "co.addr": "Address", "co.time": "Time Slot",
      "co.t1": "Morning 10:00–13:00", "co.t2": "Afternoon 13:00–17:00", "co.t3": "Evening 17:00–20:00 · Golden Hour",
      "co.pay": "Payment", "co.p1": "Credit Card", "co.p2": "LINE Pay", "co.p3": "Apple Pay",
      "co.back": "← Back to cart", "co.submit": "Place Order",
      "done.title": "Order Confirmed", "done.desc": "Our florists will pick your stems at dawn on delivery day. You'll get a tracking link when it ships.",
      "done.cta": "Keep Shopping", "you.like": "You may also like",
    },
  };

  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("sl-lang") || "zh";
  if (!I18N[lang]) lang = "zh";
  const t = (k) => (I18N[lang][k] ?? I18N.zh[k] ?? k);
  const money = (n) => "NT$" + n.toLocaleString("en-US");
  const pname = (p) => (lang === "zh" ? p.zh : p.en);
  const psub = (p) => (lang === "zh" ? p.en : p.zh);

  /* ---------------- Cart store ---------------- */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("sl-cart")) || {}; } catch { return {}; } },
    set(c) { localStorage.setItem("sl-cart", JSON.stringify(c)); emit(); },
    add(id, n = 1) { const c = this.get(); c[id] = (c[id] || 0) + n; this.set(c); },
    qty(id, n) { const c = this.get(); if (n <= 0) delete c[id]; else c[id] = n; this.set(c); },
    clear() { this.set({}); },
    count() { return Object.values(this.get()).reduce((a, b) => a + b, 0); },
    lines() { const c = this.get(); return PRODUCTS.filter((p) => c[p.id]).map((p) => ({ p, n: c[p.id] })); },
  };
  const listeners = [];
  const emit = () => listeners.forEach((f) => f());

  /* ---------------- Shared chrome ---------------- */
  const logo = `<a href="index.html" class="logo" aria-label="SOLARIUM home">
      <span class="logo__zh">日光室<span class="logo__dot"></span></span>
      <span class="logo__en">SOLARIUM<br>FLORA LAB</span></a>`;

  function renderHeader() {
    const el = document.querySelector("[data-slot=header]");
    if (!el) return;
    el.innerHTML = `
      <header class="header"><div class="wrap header__inner">
        ${logo}
        <nav class="nav">
          <a href="index.html#shop">${t("nav.shop")}</a>
          <a href="index.html#collections">${t("nav.collections")}</a>
          <a href="index.html#lab">${t("nav.lab")}</a>
          <a href="index.html#subscribe">${t("nav.subscribe")}</a>
          <a href="index.html#story">${t("nav.story")}</a>
        </nav>
        <div class="header__tools">
          <div class="lang" role="group" aria-label="Language">
            <button data-lang="zh" class="${lang === "zh" ? "is-active" : ""}">中</button>
            <button data-lang="en" class="${lang === "en" ? "is-active" : ""}">EN</button>
          </div>
          <a href="cart.html" class="cart-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>
            <span class="cart-btn__label">${t("cart")}</span>
            <span class="cart-btn__count" data-count>${store.count()}</span>
          </a>
          <button class="burger" aria-label="Menu" data-menu-open><span></span></button>
        </div>
      </div></header>
      <div class="menu" data-menu>
        <div class="menu__top">${logo}<button class="menu__close" data-menu-close aria-label="Close">✕</button></div>
        <nav class="menu__list">
          ${[["shop", "01"], ["collections", "02"], ["lab", "03"], ["subscribe", "04"], ["story", "05"]]
            .map(([k, n]) => `<a href="index.html#${k}" data-menu-close>${t("nav." + k)}<span>${n}</span></a>`).join("")}
          <a href="cart.html">${t("cart")}<span>06</span></a>
        </nav>
      </div>`;
    el.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    const menu = el.querySelector("[data-menu]");
    el.querySelector("[data-menu-open]").addEventListener("click", () => menu.classList.add("is-open"));
    el.querySelectorAll("[data-menu-close]").forEach((b) => b.addEventListener("click", () => menu.classList.remove("is-open")));
  }

  function renderFooter() {
    const el = document.querySelector("[data-slot=footer]");
    if (!el) return;
    el.innerHTML = `
      <footer class="footer" id="contact"><div class="wrap">
        <div class="footer__grid">
          <div class="footer__brand">${logo}<p>${t("ft.brand")}</p></div>
          <div><h4>SHOP</h4><ul>
            <li><a href="index.html#shop">${t("ft.shop")}</a></li>
            <li><a href="index.html#collections">${t("ft.bouquet")}</a></li>
            <li><a href="index.html#collections">${t("ft.stem")}</a></li>
            <li><a href="index.html#subscribe">${t("ft.sub")}</a></li>
            <li><a href="cart.html">${t("ft.cart")}</a></li></ul></div>
          <div><h4>ABOUT</h4><ul>
            <li><a href="index.html#story">${t("ft.story")}</a></li>
            <li><a href="index.html#lab">${t("ft.lab")}</a></li>
            <li><a href="#">${t("ft.faq")}</a></li>
            <li><a href="#">${t("ft.care")}</a></li>
            <li><a href="#">${t("ft.privacy")}</a></li></ul></div>
          <div><h4>CONTACT</h4><ul class="footer__contact">
            <li><span>LINE</span>@solarium.flora</li>
            <li><span>MAIL</span>hello@solarium.flora</li>
            <li><span>TEL</span>02-2345-6789</li>
            <li><span>OPEN</span>${t("ft.hours")}</li></ul>
            <form class="footer__news" onsubmit="event.preventDefault();this.reset();">
              <input type="email" placeholder="${t("ft.newsPh")}" aria-label="${t("ft.news")}" required><button>${t("ft.join")}</button>
            </form></div>
        </div>
        <div class="footer__bottom">
          <span>© 2026 ${t("ft.rights")}</span>
          <span class="live"><span class="pulse"></span>STUDIO ONLINE · 25.03°N 121.56°E</span>
        </div>
      </div>
      <div class="footer__mark" aria-hidden="true">SOLARIUM</div></footer>`;
  }

  /* ---------------- Product cards ---------------- */
  function cardHTML(p) {
    return `<article class="card reveal" data-cat="${p.cat}">
      <div class="card__media">
        <img src="${IMG(p.img, 700)}" alt="${pname(p)}" loading="lazy">
        <span class="card__sku">${p.id}</span>
        ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ""}
        <button class="card__add" data-add="${p.id}">+ ${t("add")}</button>
      </div>
      <div class="card__info">
        <div><h3 class="card__name">${pname(p)}</h3><div class="card__en">${psub(p)}</div></div>
        <div class="card__price">${money(p.price)}</div>
      </div>
      <div class="card__spec"><span>${t("spec.stem")} <i>${p.stem}</i></span><span>${t("spec.life")} <i>${p.life}</i></span><span>${t("spec.tone")} <i>${p.tone}</i></span></div>
    </article>`;
  }

  function bindAdd(root) {
    root.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
      store.add(b.dataset.add);
      toast(PRODUCTS.find((p) => p.id === b.dataset.add));
    }));
  }

  let toastTimer;
  function toast(p) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.innerHTML = `<img src="${IMG(p.img, 120)}" alt=""><div><small>${t("toast.added")}</small>${pname(p)}</div><a href="cart.html">${t("toast.view")}</a>`;
    requestAnimationFrame(() => el.classList.add("is-show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
  }

  /* ---------------- Static text ---------------- */
  function applyStatic() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    const tt = document.querySelector("[data-title]");
    if (tt) document.title = tt.dataset[lang === "zh" ? "titleZh" : "titleEn"];
  }

  /* ---------------- Reveal on scroll ---------------- */
  let io;
  function observeReveal() {
    io ??= new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal:not(.is-in), .step:not(.is-in)").forEach((el) => io.observe(el));
  }

  /* ---------------- Language ---------------- */
  const pageRenderers = [];
  function setLang(l) {
    lang = l; localStorage.setItem("sl-lang", l);
    const u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u);
    renderAll();
  }
  function renderAll() {
    applyStatic(); renderHeader(); renderFooter();
    pageRenderers.forEach((f) => f());
    observeReveal();
  }
  listeners.push(() => document.querySelectorAll("[data-count]").forEach((e) => (e.textContent = store.count())));

  window.SL = { PRODUCTS, IMG, t, money, pname, psub, store, cardHTML, bindAdd, observeReveal, listeners,
    get lang() { return lang; }, onRender(f) { pageRenderers.push(f); }, start: renderAll };
})();
