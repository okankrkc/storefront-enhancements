/* =========================================================
   Product Page Actions – Ürün detay sayfası (v2 – lazy)
   1) Sepete Ekle altına hızlı bilgi butonları + sağdan açılan panel
   2) Masaüstünde aşağı inince alttan çıkan sabit "Sepete Ekle" çubuğu
   3) Mobil sabit çubuktaki boş "Tahmini Kargoya Teslim Süresi" satırını gizleme
   Yükleme sırası:
   - Hemen: sadece CSS + 5 buton (Sepete Ekle'nin altında, kayma olmasın diye)
   - Hemen (çok hafif): mobil kargo satırı düzeltmesi
   - Tarayıcı boşa çıkınca: sabit çubuğun izleyicisi
   - İlk tıklamada: panel (drawer) ve içerikleri
   - Çubuk ilk kez gerektiğinde: sabit çubuğun HTML'i
   ========================================================= */
(function () {
  var CFG = {
    whatsapp: '900000000000', // Satış danışmanı numarası
    puanOrani: 3,          // Her alışverişte kazanılan Puan yüzdesi (Club SSS sayfasına göre %3)
    clubSayfa: '/loyalty-faq',
    uyeOlSayfa: '/UyeOl'
  };

  var ICON = {
    teslimat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    club: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9.5 11.5l1.8 1.8 3.4-3.6"/></svg>',
    yikama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l2 12h14l2-12"/><path d="M3 7c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0"/><path d="M10 14h4"/></svg>',
    sertifika: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    danisman: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/><path d="M9 10h6M9 13h4"/></svg>'
  };

  var CSS = '' +
    '.sf-acts{display:grid;gap:8px;margin:14px 0 6px;float:left;clear:both;width:100%;box-sizing:border-box;font-family:Outfit,sans-serif}' +
    '.sf-act{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:74px;padding:10px 4px;border:1px solid #d9e3e8;border-radius:5px;background:#fff;color:#025473;font:600 12px/1.2 Outfit,sans-serif;text-align:center;cursor:pointer;transition:border-color .2s,box-shadow .2s}' +
    '.sf-act:hover{border-color:#025473;box-shadow:0 2px 10px rgba(2,84,115,.12)}' +
    '.sf-act svg{width:22px;height:22px;flex:none}' +
    '@media(max-width:768px){.sf-acts{gap:6px}.sf-act{min-height:66px;padding:8px 2px;font-size:10.5px}.sf-act svg{width:20px;height:20px}}' +
    '.sf-ov{position:fixed;inset:0;background:rgba(0,0,0,.45);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;z-index:2147483640}' +
    '.sf-dr{position:fixed;top:0;right:0;height:100%;width:480px;max-width:100%;background:#fff;transform:translateX(100%);transition:transform .3s ease;z-index:2147483641;display:flex;flex-direction:column;font-family:Outfit,sans-serif;box-shadow:-10px 0 30px rgba(0,0,0,.12)}' +
    'html.sf-open .sf-ov{opacity:1;visibility:visible}html.sf-open .sf-dr{transform:none}html.sf-open,html.sf-open body{overflow:hidden!important}' +
    '.sf-dr-h{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid #e6edf0}' +
    '.sf-dr-t{font-size:18px;font-weight:600;color:#025473}' +
    '.sf-dr-x{background:none;border:0;font-size:30px;line-height:1;color:#025473;cursor:pointer;padding:0 4px}' +
    '.sf-dr-b{padding:20px 22px 30px;overflow-y:auto;flex:1;font-size:14px;line-height:1.6;color:#1f2d33}' +
    '.sf-dr-b img{max-width:100%;height:auto}' +
    '.sf-club-hero{background:#025473;color:#fff;border-radius:8px;padding:18px 20px;margin-bottom:18px}' +
    '.sf-club-kicker{font-size:13px;opacity:.85;margin:0 0 2px}' +
    '.sf-club-puan{font-size:26px;font-weight:700;line-height:1.2;margin:0}' +
    '.sf-club-puan small{font-size:15px;font-weight:500;opacity:.9}' +
    '.sf-club-sub{margin:8px 0 0;font-size:13.5px;color:#fff}' +
    '.sf-club-hero .sf-btn{background:#fff;color:#025473!important;margin-top:12px}' +
    '.sf-club ul{list-style:none;padding:0;margin:0 0 18px}' +
    '.sf-club li{position:relative;padding:9px 0 9px 28px;border-bottom:1px solid #eef3f5}' +
    '.sf-club li:before{content:"";position:absolute;left:4px;top:15px;width:10px;height:6px;border-left:2px solid #025473;border-bottom:2px solid #025473;transform:rotate(-45deg)}' +
    '.sf-btn{display:inline-block;background:#025473;color:#fff!important;padding:11px 20px;border-radius:5px;font-weight:600;text-decoration:none!important;margin-right:10px}' +
    '.sf-lnk{color:#025473!important;font-weight:600;text-decoration:underline!important}' +
    '.sf-sb{position:fixed;left:50%;bottom:16px;transform:translate(-50%,160%);width:min(900px,calc(100% - 32px));background:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.18);z-index:9990;transition:transform .3s ease;font-family:Outfit,sans-serif}' +
    '.sf-sb.on{transform:translate(-50%,0)}' +
    '.sf-sb-in{display:flex;align-items:center;gap:14px;padding:10px 12px}' +
    '.sf-sb img{width:48px;height:48px;object-fit:cover;border-radius:6px;flex:none}' +
    '.sf-sb-n{flex:1;min-width:0;font-size:14px;color:#1f2d33;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.sf-sb-p{font-size:17px;font-weight:700;color:#025473;white-space:nowrap}' +
    '.sf-sb-btn{background:#025473;color:#fff;border:0;border-radius:5px;height:44px;padding:0 34px;font:600 15px Outfit,sans-serif;cursor:pointer;flex:none}' +
    '.sf-sb-btn:hover{background:#013f57}' +
    '@media(max-width:768px){.sf-sb{display:none!important}}';

  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function idle(fn) { if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 2500 }); else setTimeout(fn, 1200); }
  // "1.920,00 TL" -> 1920
  function trPrice(s) { var n = parseFloat(String(s).replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; }

  function init() {
    if (window.__sfPD) return;
    var buy = document.querySelector('.RightDetail #divSatinAl');
    var area = document.querySelector('#divUrunOzellikAlani');
    if (!buy || !area) return;               // ürün detay sayfası değilse çalışma
    window.__sfPD = true;

    var st = document.createElement('style');
    st.id = 'sf-pd-css';
    st.textContent = CSS;
    document.head.appendChild(st);

    var model = window.productDetailModel || {};
    var name = model.productName || txt(document.querySelector('.RightDetail h1'));
    var stock = model.stockCode || '';
    var lis = area.querySelectorAll('li[class*="Tab"]');
    var panels = area.querySelectorAll('.urunDetayPanel');

    function tabPanel(re) {
      for (var i = 0; i < lis.length; i++) {
        if (re.test(txt(lis[i])) && panels[i] && (txt(panels[i]).length > 5 || panels[i].querySelector('img'))) return panels[i];
      }
      return null;
    }

    /* ---- Club içeriği (tıklanınca, o anki fiyat ve adetle hesaplanır) ---- */
    function clubHTML() {
      var u = null;
      try { (window.dataLayer || []).forEach(function (d) { if (d && d.user) u = d.user; }); } catch (e) {}
      var logged = !!(u && u.user_id);
      var price = trPrice(txt(document.querySelector('.RightDetail .spanFiyat'))) || parseFloat(model.productPriceKDVIncluded || 0);
      var qtyEl = document.getElementById('txtbxurunSiparisAdedi');
      var qty = Math.max(1, parseInt(qtyEl && qtyEl.value, 10) || 1);
      var puan = Math.floor(price * qty * CFG.puanOrani / 100);
      var hero = '<div class="sf-club-hero">' +
        (puan > 0
          ? '<p class="sf-club-kicker">' + (qty > 1 ? qty + ' adet bu üründen' : 'Bu üründen') + ' kazanacağın</p>' +
            '<p class="sf-club-puan">' + puan + ' Puan <small>= ' + puan + ' TL</small></p>'
          : '<p class="sf-club-puan">Her alışverişte Puan</p>') +
        (logged
          ? '<p class="sf-club-sub">Club üyesisin, bu alışverişinde puan kazanırsın.</p>'
          : '<p class="sf-club-sub">Ücretsiz Club üyesi ol, bu puanı kazan ve ilk alışverişine özel indirimi yakala.</p>' +
            '<a class="sf-btn" href="' + CFG.uyeOlSayfa + '">Üye Ol</a>') +
        '</div>';
      return '<div class="sf-club">' + hero + '<ul>' +
        '<li>Her alışverişte <strong>%' + CFG.puanOrani + ' Puan</strong></li>' +
        '<li><strong>1 Puan = 1 TL</strong>, sonraki alışverişlerinde kullanılır</li>' +
        '<li>Davet ettiğin her arkadaş için <strong>10 Puan</strong></li>' +
        '<li>Satın aldığın ürüne yorum yap, <strong>2 Puan</strong> kazan</li>' +
        '</ul><a class="sf-lnk" href="' + CFG.clubSayfa + '">Club avantajları</a></div>';
    }

    /* ---- WhatsApp ---- */
    function openWA() {
      var url = location.href.split('?')[0];
      var msg = 'Merhaba, ' + name + (stock ? ' (' + stock + ')' : '') + ' hakkında bilgi almak istiyorum. ' + url;
      var link = CFG.whatsapp
        ? 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(msg)
        : 'https://api.whatsapp.com/send?text=' + encodeURIComponent(msg);
      window.open(link, '_blank');
    }

    /* ---- Panel (drawer): ilk tıklamada oluşturulur ---- */
    var dr = null;
    function closeDr() { document.documentElement.classList.remove('sf-open'); }
    function openDr(title, html) {
      if (!dr) {
        var ov = document.createElement('div'); ov.className = 'sf-ov';
        dr = document.createElement('aside');
        dr.className = 'sf-dr'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true');
        dr.innerHTML = '<div class="sf-dr-h"><span class="sf-dr-t"></span><button type="button" class="sf-dr-x" aria-label="Kapat">&times;</button></div><div class="sf-dr-b"></div>';
        document.body.appendChild(ov); document.body.appendChild(dr);
        ov.addEventListener('click', closeDr);
        dr.querySelector('.sf-dr-x').addEventListener('click', closeDr);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDr(); });
        dr.getBoundingClientRect(); // ilk açılışta kayma animasyonu çalışsın
      }
      dr.querySelector('.sf-dr-t').textContent = title;
      var body = dr.querySelector('.sf-dr-b');
      body.innerHTML = html; body.scrollTop = 0;
      requestAnimationFrame(function () { document.documentElement.classList.add('sf-open'); });
    }

    /* ---- Butonlar (hemen) ---- */
    var tTes = tabPanel(/Teslimat/i), tYik = tabPanel(/Yıkama/i), tSer = tabPanel(/Sertifika/i);
    var items = [
      tTes && { label: 'Teslimat / İade', title: 'Teslimat ve İadeler', icon: ICON.teslimat, html: function () { return tTes.innerHTML; } },
      { label: 'Club', title: 'Club Ayrıcalıkları', icon: ICON.club, html: clubHTML },
      tYik && { label: 'Yıkama Talimatı', title: 'Yıkama Talimatı', icon: ICON.yikama, html: function () { return tYik.innerHTML; } },
      tSer && { label: 'Sertifikalar', title: 'Sertifikalar', icon: ICON.sertifika, html: function () { return tSer.innerHTML; } },
      { label: 'Satış Danışmanı', icon: ICON.danisman, action: openWA }
    ].filter(Boolean);

    var wrap = document.createElement('div');
    wrap.className = 'sf-acts';
    wrap.style.gridTemplateColumns = 'repeat(' + items.length + ',1fr)';
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sf-act';
      b.innerHTML = it.icon + '<span>' + it.label + '</span>';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        if (it.action) it.action(); else openDr(it.title, it.html());
      });
      wrap.appendChild(b);
    });
    buy.parentNode.insertBefore(wrap, buy.nextSibling);

    /* ---- Boşta: sabit çubuk izleyicisi (çubuğun kendisi ilk gerektiğinde kurulur) ---- */
    idle(function () {
      var mainBtn = document.querySelector('.RightDetail .basketBtn .Addtobasket');
      if (mainBtn && 'IntersectionObserver' in window && window.matchMedia('(min-width: 769px)').matches) {
        var sb = null;
        var build = function () {
          var im = document.querySelector('.leftImage img');
          var src = im ? (im.currentSrc || im.getAttribute('data-src') || im.src) : '';
          sb = document.createElement('div');
          sb.className = 'sf-sb';
          sb.innerHTML = '<div class="sf-sb-in">' + (src ? '<img alt="" decoding="async" src="' + src + '">' : '') +
            '<div class="sf-sb-n"></div><div class="sf-sb-p"></div>' +
            '<button type="button" class="sf-sb-btn">Sepete Ekle</button></div>';
          sb.querySelector('.sf-sb-n').textContent = name;
          sb.querySelector('.sf-sb-p').textContent = txt(document.querySelector('.RightDetail .spanFiyat'));
          sb.querySelector('.sf-sb-btn').addEventListener('click', function () { mainBtn.click(); });
          document.body.appendChild(sb);
          sb.getBoundingClientRect();
        };
        new IntersectionObserver(function (en) {
          var show = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
          if (show && !sb) build();
          if (sb) sb.classList.toggle('on', show);
        }).observe(mainBtn);
      }
    });

    /* ---- Mobil: boş kargo süresi satırı (hemen, görünüp kaybolmasın diye) ---- */
    function fixDetayFix() {
      document.querySelectorAll('.DetayFix .left_line').forEach(function (s) {
        if (!/Kargoya Teslim/i.test(s.textContent)) return;
        var row = s.parentElement, r = row.querySelector('.right_line');
        var v = r ? r.textContent.trim() : '';
        if (v && v !== 'undefined') return;
        if (row.classList.contains('DetayFix') || row.querySelector('.Addtobasket')) {
          [s, row.querySelector('.center_line'), r].forEach(function (x) { if (x) x.style.display = 'none'; });
        } else row.style.display = 'none';
      });
    }
    fixDetayFix(); setTimeout(fixDetayFix, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
