/* Minh hoạ cho trang .NET backend. Cần assets/viz.js nạp trước. */
(function (VZ) {
  'use strict';
  if (!VZ) return;
  var h = VZ.h;

  VZ.css('vz-net', [
    '.vz{--accent-ink:var(--bg,#fff)}',
    '.vzn-chain{display:flex;align-items:stretch;flex-wrap:wrap;gap:6px 0}',
    '.vzn-step{flex:1;min-width:108px;padding:8px 9px;border-radius:9px;border:1.5px solid var(--vz-line);background:var(--vz-bg);display:grid;gap:3px;align-content:start;transition:border-color .2s,background .2s,box-shadow .2s,opacity .2s}',
    '.vzn-step b{font-family:var(--vz-mono);font-size:11.5px;overflow-wrap:anywhere}.vzn-step span{font-size:11.5px;color:var(--vz-muted)}',
    '.vzn-step.on{border-color:var(--vz-acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--vz-acc) 25%,transparent)}',
    '.vzn-step.ok{border-color:var(--vz-green);background:var(--vz-green-s)}',
    '.vzn-step.no{border-color:var(--vz-red);background:var(--vz-red-s)}',
    '.vzn-step.skip{opacity:.45;border-style:dashed}',
    '.vzn-arr{display:grid;place-items:center;padding:0 4px;color:var(--vz-muted);font-size:13px}',
    '@media (max-width:560px){.vzn-chain{flex-direction:column}.vzn-arr{transform:rotate(90deg);height:16px}}',
    /* binding */
    '.vzn-code{font-family:var(--vz-mono);font-size:12.5px;line-height:1.95;white-space:pre;overflow-x:auto;margin:0}',
    '.vzn-tok{border:0;border-radius:5px;padding:1px 5px;font:inherit;line-height:1.5;cursor:pointer;color:inherit;background:var(--c-s);box-shadow:inset 0 -2px 0 var(--c)}',
    '.vzn-tok.dim{opacity:.35}.vzn-tok.hot{outline:2px solid var(--c);outline-offset:1px;font-weight:700}',
    /* lifetimes */
    '.vz-stage.vz-col{align-content:start}',
    '.vzn-reqs{display:grid;gap:10px}',
    '.vzn-req{border:1.5px solid var(--vz-line);border-radius:10px;padding:10px;background:var(--vz-bg);display:grid;gap:8px}',
    '.vzn-req>b{font-size:13px}',
    '.vzn-svc{display:grid;gap:5px;min-width:0}.vzn-svc>span{font-family:var(--vz-mono);font-size:12px;font-weight:600}',
    '.vzn-ids{display:flex;flex-wrap:wrap;gap:5px}',
    '.vzn-id{font-size:12px;border-radius:7px;padding:2px 8px;border:1.5px solid var(--c);background:var(--c-s);color:var(--c);font-weight:600}',
    '.vzn-id code{font-weight:700}',
    /* threads */
    '.vzn-gantt{display:grid;gap:4px}',
    '.vzn-g{display:grid;grid-template-columns:3.2em minmax(0,1fr);align-items:center;gap:8px;font-family:var(--vz-mono);font-size:11.5px}',
    '.vzn-bar{position:relative;height:18px;border-radius:5px;background:var(--vz-bg);border:1px solid var(--vz-line);overflow:hidden}',
    '.vzn-bar i{position:absolute;top:0;bottom:0}',
    '.vzn-run{background:var(--vz-acc)}.vzn-block{background:var(--vz-red)}.vzn-free{background:repeating-linear-gradient(90deg,var(--vz-green) 0 5px,transparent 5px 9px);opacity:.8}',
    '.vzn-queue{background:var(--vz-amber-s);border-right:2px solid var(--vz-amber)}',
    /* tracking */
    '.vzn-ent{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;border:1.5px solid var(--vz-line);border-radius:9px;padding:7px 10px;background:var(--vz-bg);font-size:13px}',
    '.vzn-ent code{font-size:12.5px;overflow-wrap:anywhere;white-space:normal!important;min-width:0}.vzn-ent .vz-pill{margin-left:auto}',
    '.vz-pill.vzn-pU{background:var(--vz-bg2);color:var(--vz-muted)}.vz-pill.vzn-pM{background:var(--vz-amber-s);color:var(--vz-amber)}.vz-pill.vzn-pA{background:var(--vz-green-s);color:var(--vz-green)}.vz-pill.vzn-pD{background:var(--vz-red-s);color:var(--vz-red)}',
    /* n+1 */
    '.vzn-q{display:grid;gap:8px}',
    '.vzn-qr{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) 9.5em;gap:8px;align-items:center;font-size:13px}',
    '.vzn-qr>div{height:16px;border-radius:5px;background:var(--vz-bg);border:1px solid var(--vz-line);overflow:hidden}',
    '.vzn-qr>div i{display:block;height:100%;min-width:3px;background:var(--vz-green);transition:width .2s}.vzn-qr.bad>div i{background:var(--vz-red)}',
    '.vzn-qr>span:last-child{font-family:var(--vz-mono);font-size:12px}',
    '@media (max-width:560px){.vzn-qr{grid-template-columns:minmax(0,1fr) auto}.vzn-qr>div{grid-column:1/-1;grid-row:2}}'
  ].join(''));

  /* Chuỗi hộp nối bằng mũi tên. items: [[key, tên, mô tả], ...] */
  function chain(items, arrow) {
    var els = {}, el = h('div', { class: 'vzn-chain' });
    items.forEach(function (b, i) {
      if (i) el.appendChild(h('span', { class: 'vzn-arr', 'aria-hidden': 'true' }, arrow));
      els[b[0]] = h('div', { class: 'vzn-step' }, h('b', null, b[1]), h('span', null, b[2]));
      el.appendChild(els[b[0]]);
    });
    el.els = els;
    el.reset = function () { for (var k in els) els[k].className = 'vzn-step'; };
    el.lit = function (k, cls) {
      for (var x in els) els[x].classList.remove('on');
      if (k) { els[k].classList.add('on'); if (cls) els[k].classList.add(cls); }
    };
    return el;
  }

  /* ---------- 1. Middleware pipeline ---------- */
  VZ.add('d-pipeline', function (root) {
    var B = {
      ex: ['ex', 'UseExceptionHandler', 'bắt lỗi'], cors: ['cors', 'UseCors', 'thêm header CORS'],
      authn: ['authn', 'UseAuthentication', 'đọc token'], authz: ['authz', 'UseAuthorization', 'kiểm tra quyền'],
      end: ['end', 'Endpoint', 'POST /orders']
    };
    var kind = 'ok', late = false, tm = VZ.timers();
    var stage = h('div', { class: 'vz-stage' }), log = h('pre', { class: 'vz-log', 'aria-live': 'polite', style: { minHeight: '11em' } });
    var out = h('p', { class: 'vz-out' });
    function run() {
      tm.stop();
      var order = late ? ['ex', 'authn', 'authz', 'cors', 'end'] : ['ex', 'cors', 'authn', 'authz', 'end'];
      var c = chain(order.map(function (k) { return B[k]; }), '⇄');
      VZ.clear(stage).appendChild(c);
      log.textContent = ''; out.textContent = '';
      var seq = [], passed = [], stop = false, status = '201', corsSeen = false;
      order.forEach(function (k) {
        if (stop) return;
        passed.push(k);
        if (k === 'ex') seq.push([k, '→ bọc try/catch quanh phần còn lại']);
        if (k === 'cors') { corsSeen = true; seq.push([k, '→ origin được phép, sẽ gắn header CORS']); }
        if (k === 'authn') seq.push([k, kind === 'anon' ? '→ không có token, user = ẩn danh, vẫn đi tiếp' : '→ token hợp lệ, user = 7']);
        if (k === 'authz') {
          if (kind === 'anon') { status = '401'; stop = true; seq.push([k, '✗ cần đăng nhập, trả 401 ngay tại đây', 'no']); }
          else seq.push([k, '→ đủ quyền']);
        }
        if (k === 'end') {
          if (kind === 'err') { status = '500'; seq.push([k, '✗ ném exception', 'no']); }
          else seq.push([k, '✓ tạo đơn, trả 201', 'ok']);
        }
      });
      var back = passed.slice(0, -1).reverse();
      back.forEach(function (k) {
        if (kind === 'err') { if (k === 'ex') seq.push([k, '← bắt được lỗi, trả 500 dạng ProblemDetails', 'ok']); return; }
        seq.push([k, k === 'cors' ? '← gắn Access-Control-Allow-Origin' : '← đi qua, ' + status]);
      });
      order.forEach(function (k) { if (passed.indexOf(k) < 0) c.els[k].classList.add('skip'); });
      seq.forEach(function (st, i) {
        tm.after(i * 420, function () {
          c.lit(st[0], st[2]);
          log.textContent += B[st[0]][1].padEnd(21) + st[1] + '\n';
          log.scrollTop = log.scrollHeight;
        });
      });
      tm.after(seq.length * 420, function () {
        c.lit(null);
        out.textContent = kind === 'ok' ? 'Client nhận 201. Request đi từ trái sang phải, response quay ngược lại đúng đường đó.'
          : kind === 'err' ? 'Client nhận 500 với thông báo chung. UseExceptionHandler phải ở ngoài cùng, vì nó chỉ bắt được lỗi của những gì nằm bên trong.'
          : corsSeen ? 'Client nhận 401 kèm header CORS: app đọc được mã 401 và chuyển tới trang đăng nhập.'
          : 'Response 401 KHÔNG có header CORS. Trình duyệt giấu mã 401 và chỉ báo "lỗi CORS", dù nguyên nhân thật là thiếu token.';
      });
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['ok', 'Hợp lệ'], ['anon', 'Thiếu token'], ['err', 'Endpoint ném lỗi']], kind, function (v) { kind = v; run(); }, 'Tình huống'),
      VZ.check('Đặt UseCors sau auth (sai)', false, function (v) { late = v; run(); }),
      VZ.btn('▶ Chạy lại', run, true)));
    root.appendChild(stage); root.appendChild(log); root.appendChild(out);
    run();
  });

  /* ---------- 2. Thread pool ---------- */
  VZ.add('d-threads', function (root) {
    var mode = 'block', threads = 2, N = 8, CPU = 10, IO = 60;
    var gantt = h('div', { class: 'vzn-gantt' }), out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    function simulate() {
      var free = [], jobs = [], i, segs = [], end = 0, busyIdle = 0;
      for (i = 0; i < threads; i++) free.push(0);
      for (i = 0; i < N; i++) { segs.push([]); jobs.push({ r: i, at: 0, part: 0 }); }
      while (jobs.length) {
        free.sort(function (a, b) { return a - b; });
        jobs.sort(function (a, b) { return a.at - b.at || a.r - b.r; });
        var j = jobs.shift(), t = Math.max(free[0], j.at), S = segs[j.r];
        if (t > j.at) S.push(['queue', j.at, t]);
        if (mode === 'block') {
          S.push(['run', t, t + CPU], ['block', t + CPU, t + CPU + IO], ['run', t + CPU + IO, t + 2 * CPU + IO]);
          free[0] = t + 2 * CPU + IO; busyIdle += IO; end = Math.max(end, free[0]);
        } else {
          S.push(['run', t, t + CPU]); free[0] = t + CPU; end = Math.max(end, free[0]);
          if (j.part === 0) { S.push(['free', t + CPU, t + CPU + IO]); jobs.push({ r: j.r, at: t + CPU + IO, part: 1 }); }
        }
      }
      return { segs: segs, end: end, idle: busyIdle };
    }
    function draw() {
      var r = simulate(), scale = Math.max(r.end, 320);   // cùng thang đo để so sánh được hai chế độ
      VZ.clear(gantt);
      r.segs.forEach(function (S, i) {
        gantt.appendChild(h('div', { class: 'vzn-g' }, h('span', null, 'req ' + (i + 1)), h('div', { class: 'vzn-bar' }, S.map(function (x) {
          return h('i', { class: 'vzn-' + x[0], style: { left: x[1] / scale * 100 + '%', width: (x[2] - x[1]) / scale * 100 + '%' } });
        }))));
      });
      out.textContent = mode === 'block'
        ? 'Xong cả 8 request sau ' + r.end + ' ms. Các thread đứng chờ suông tổng cộng ' + r.idle + ' ms, request sau phải xếp hàng.'
        : 'Xong cả 8 request sau ' + r.end + ' ms. Trong lúc chờ database, thread được trả về pool để phục vụ request khác.';
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['block', '.Result (chặn)'], ['async', 'await']], mode, function (v) { mode = v; draw(); }, 'Cách chờ'),
      VZ.range('Số thread', 1, 4, 1, threads, function (v) { threads = v; draw(); })));
    root.appendChild(h('div', { class: 'vz-stage' }, gantt));
    root.appendChild(h('div', { class: 'vz-legend' },
      h('span', null, h('i', { class: 'vzn-run' }), 'chạy code'),
      h('span', null, h('i', { class: 'vzn-block' }), 'giữ thread, đứng chờ'),
      h('span', null, h('i', { class: 'vzn-free' }), 'chờ database, không giữ thread'),
      h('span', null, h('i', { class: 'vzn-queue' }), 'xếp hàng chờ thread')));
    root.appendChild(out);
    root.appendChild(h('p', { class: 'vz-muted', style: { fontSize: '12.5px' } }, 'Mô phỏng: mỗi request chạy code 10 ms, chờ database 60 ms, chạy code thêm 10 ms.'));
    draw();
  });

  /* ---------- 3. Parameter binding ---------- */
  VZ.add('d-binding', function (root) {
    var K = {
      route: ['blue', 'Đường dẫn: đoạn {id:int} khớp với tham số cùng tên. Không phải số thì route không khớp, trả 404.'],
      query: ['green', 'Query string: kiểu đơn giản, không có tên trong route. Có giá trị mặc định nên không bắt buộc.'],
      header: ['amber', 'Header: phải ghi rõ [FromHeader], vì tên header thường có dấu gạch.'],
      user: ['red', 'Middleware UseAuthentication đọc token, dựng ClaimsPrincipal rồi framework đưa vào.'],
      body: ['purple', 'Body JSON: kiểu record hoặc class. Mỗi handler chỉ có một tham số từ body.'],
      di: ['teal', 'Không nằm trong request: lấy từ DI container và từ kết nối hiện tại.']
    };
    var toks = [], out = h('p', { class: 'vz-out', 'aria-live': 'polite' }), cur = null;
    function T(k, text) {
      var b = h('button', { type: 'button', class: 'vzn-tok', 'aria-pressed': 'false', style: { '--c': 'var(--vz-' + K[k][0] + ')', '--c-s': 'var(--vz-' + K[k][0] + '-s)' }, onclick: function () { pick(k); } }, text);
      toks.push([k, b]);
      return b;
    }
    function pick(k) {
      cur = cur === k ? null : k;
      toks.forEach(function (t) {
        t[1].className = 'vzn-tok' + (cur ? (t[0] === cur ? ' hot' : ' dim') : '');
        t[1].setAttribute('aria-pressed', String(t[0] === cur));
      });
      out.textContent = cur ? K[cur][1] : 'Bấm vào một phần có màu.';
    }
    var req = h('pre', { class: 'vzn-code' },
      'PUT /api/orders/', T('route', '42'), '?', T('query', 'notify=true'), '\n',
      T('header', 'X-Tenant: hcm'), '\n',
      T('user', 'Authorization: Bearer eyJ…'), '\n\n',
      T('body', '{ "customerName": "An" }'));
    var fn = h('pre', { class: 'vzn-code' },
      'app.MapPut("/api/orders/{id:int}", (\n  ',
      T('route', 'int id'), ',\n  ',
      T('header', '[FromHeader(Name = "X-Tenant")] string tenant'), ',\n  ',
      T('user', 'ClaimsPrincipal user'), ',\n  ',
      T('body', 'UpdateOrder body'), ',\n  ',
      T('di', 'OrderService service'), ',\n  ',
      T('di', 'CancellationToken ct'), ',\n  ',
      T('query', 'bool notify = false'), ') => …);');
    root.appendChild(h('div', { class: 'vz-split', style: { gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))' } },
      h('div', { class: 'vz-stage vz-col' }, h('span', { class: 'vz-lbl' }, 'Request'), req),
      h('div', { class: 'vz-stage vz-col' }, h('span', { class: 'vz-lbl' }, 'Handler'), fn)));
    root.appendChild(out);
    pick('route');
  });

  /* ---------- 4. DI lifetimes ---------- */
  VZ.add('d-lifetimes', function (root) {
    var n = 0, nextId, single, list = h('div', { class: 'vzn-reqs' });
    function id(label, c, v) {
      return h('span', { class: 'vzn-id', style: { '--c': 'var(--vz-' + c + ')', '--c-s': 'var(--vz-' + c + '-s)' } }, label + ' ', h('code', null, '#' + v));
    }
    function send() {
      n++;
      var scoped = nextId++;
      function svc(name) {
        return h('div', { class: 'vzn-svc' }, h('span', null, name), h('div', { class: 'vzn-ids' },
          id('Singleton', 'blue', single), id('Scoped', 'green', scoped), id('Transient', 'amber', nextId++)));
      }
      var card = h('div', { class: 'vzn-req vz-in' }, h('b', null, 'Request ' + n), h('div', { class: 'vz-split' }, svc('OrderService'), svc('InvoiceService')));
      list.insertBefore(card, list.firstChild);
      while (list.children.length > 3) list.removeChild(list.lastChild);
    }
    function reset() { VZ.clear(list); n = 0; single = 1; nextId = 2; send(); send(); }
    root.appendChild(h('div', { class: 'vz-row' }, VZ.btn('Gửi thêm request', send, true), VZ.btn('Khởi động lại app', reset)));
    root.appendChild(h('div', { class: 'vz-stage' }, list));
    root.appendChild(h('p', { class: 'vz-out' }, 'Mỗi số # là một object. Singleton giữ nguyên số cho tới khi app khởi động lại. Scoped giống nhau trong cùng một request, sang request khác thì đổi. Transient lúc nào cũng mới.'));
    reset();
  });

  /* ---------- 5. Change tracking ---------- */
  VZ.add('d-tracking', function (root) {
    var ST = { U: 'Unchanged', M: 'Modified', A: 'Added', D: 'Deleted' };
    var ents, nextId, order1InDb, box = h('div', { class: 'vz-col' });
    var log = h('pre', { class: 'vz-log', 'aria-live': 'polite', style: { minHeight: '7.5em' } });
    var bFind, bEdit, bAdd, bDel, bSave;
    function w(t) { log.textContent += t + '\n'; log.scrollTop = log.scrollHeight; }
    function first() { return ents.filter(function (e) { return e.id === 1; })[0]; }
    function draw() {
      VZ.clear(box);
      if (!ents.length) box.appendChild(h('p', { class: 'vz-muted' }, 'DbContext chưa theo dõi object nào.'));
      ents.forEach(function (e) {
        box.appendChild(h('div', { class: 'vzn-ent' },
          h('code', null, 'Order { Id = ' + (e.id || '0 (chưa có)') + ', CustomerName = "' + e.name + '", Status = ' + e.status + ' }'),
          h('span', { class: 'vz-pill vzn-p' + e.st }, ST[e.st])));
      });
      var f = first();
      bFind.disabled = !!f;
      bEdit.disabled = !f || f.st === 'D' || f.status === 'Paid';
      bDel.disabled = !f || f.st === 'D';
      bAdd.disabled = ents.length >= 4;
    }
    function reset() { ents = []; nextId = 2; order1InDb = 'Pending'; log.textContent = ''; draw(); }
    bFind = VZ.btn('var o = await FindAsync(1)', function () {
      w('SELECT … FROM Orders WHERE Id = 1');
      if (order1InDb) ents.unshift({ id: 1, name: 'An', status: order1InDb, st: 'U' }); else w('-- không có dòng nào, o = null');
      draw();
    });
    bEdit = VZ.btn('o.Status = Paid', function () { var f = first(); f.status = 'Paid'; f.st = 'M'; w('-- chưa có SQL nào, chỉ đổi object trong RAM'); draw(); });
    bAdd = VZ.btn('db.Orders.Add(đơn mới)', function () { ents.push({ id: 0, name: 'Bình', status: 'Pending', st: 'A' }); w('-- chưa có SQL nào, chờ SaveChanges'); draw(); });
    bDel = VZ.btn('db.Orders.Remove(o)', function () { first().st = 'D'; w('-- chưa có SQL nào, chờ SaveChanges'); draw(); });
    bSave = VZ.btn('await SaveChangesAsync()', function () {
      var ch = ents.filter(function (e) { return e.st !== 'U'; });
      if (!ch.length) { w('-- không có gì thay đổi, không gửi SQL'); return; }
      w('BEGIN TRANSACTION');
      ch.forEach(function (e) {
        if (e.st === 'M') { w("UPDATE Orders SET Status = 'Paid' WHERE Id = 1"); order1InDb = 'Paid'; }
        if (e.st === 'A') { w("INSERT INTO Orders (CustomerName, Status, …) VALUES ('Bình', 'Pending', …)"); e.id = nextId++; }
        if (e.st === 'D') { w('DELETE FROM Orders WHERE Id = 1'); order1InDb = null; }
      });
      w('COMMIT');
      ents = ents.filter(function (e) { return e.st !== 'D'; });
      ents.forEach(function (e) { e.st = 'U'; });
      draw();
    }, true);
    root.appendChild(h('div', { class: 'vz-row' }, bFind, bEdit, bAdd, bDel, bSave, VZ.btn('Làm lại', reset)));
    root.appendChild(h('div', { class: 'vz-stage vz-col' }, h('span', { class: 'vz-lbl' }, 'DbContext đang theo dõi'), box));
    root.appendChild(h('span', { class: 'vz-lbl' }, 'SQL gửi tới database'));
    root.appendChild(log);
    reset();
    bFind.click(); bEdit.click();
  });

  /* ---------- 6. N+1 ---------- */
  VZ.add('d-nplus1', function (root) {
    var RTT = 3, orders = 30, rows = h('div', { class: 'vzn-q' }), out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    var KINDS = [
      ['Lặp từng đơn', function (n) { return n + 1; }, true],
      ['Include', function () { return 1; }],
      ['Include + AsSplitQuery', function () { return 2; }]
    ];
    function draw() {
      VZ.clear(rows);
      var max = orders + 1;
      KINDS.forEach(function (k) {
        var q = k[1](orders);
        rows.appendChild(h('div', { class: 'vzn-qr' + (k[2] && orders > 1 ? ' bad' : '') }, h('span', null, k[0]), h('div', null, h('i', { style: { width: q / Math.max(max, 2) * 100 + '%' } })),
          h('span', null, q + ' câu · ~' + q * RTT + ' ms')));
      });
      out.textContent = orders + ' đơn: lặp từng đơn tốn 1 câu lấy danh sách + ' + orders + ' câu lấy món. Máy dev có vài dòng dữ liệu nên không thấy chậm, lên production mới lộ.';
    }
    root.appendChild(h('div', { class: 'vz-row' }, VZ.range('Số đơn trên trang', 1, 100, 1, orders, function (v) { orders = v; draw(); })));
    root.appendChild(h('div', { class: 'vz-stage' }, rows));
    root.appendChild(out);
    root.appendChild(h('p', { class: 'vz-muted', style: { fontSize: '12.5px' } }, 'Giả định mỗi chuyến đi về database mất 3 ms, chưa tính thời gian chạy query.'));
    draw();
  });

  /* ---------- 7. 401 / 403 ---------- */
  VZ.add('d-auth', function (root) {
    var tok = 'none', role = 'user';
    var c = chain([['authn', 'Authentication', 'bạn là ai?'], ['authz', 'Authorization', 'cần role admin'], ['end', 'Endpoint', 'DELETE /orders/42']], '→');
    var out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    var roleSeg = VZ.seg([['user', 'role = user'], ['admin', 'role = admin']], role, function (v) { role = v; draw(); }, 'Quyền trong token');
    function draw() {
      c.reset();
      var valid = tok === 'ok';
      [].forEach.call(roleSeg.querySelectorAll('button'), function (b) { b.disabled = !valid; });
      roleSeg.style.opacity = valid ? '' : '.45';
      if (valid) c.els.authn.classList.add('ok');
      if (!valid) {
        c.els.authz.classList.add('no'); c.els.end.classList.add('skip');
        out.textContent = (tok === 'none' ? 'Không có token: ' : 'Token hết hạn: ') + 'user là ẩn danh, bước phân quyền trả 401 Unauthorized. App nên ' + (tok === 'none' ? 'mở màn hình đăng nhập.' : 'dùng refresh token lấy token mới rồi gửi lại một lần.');
      } else if (role === 'user') {
        c.els.authz.classList.add('no'); c.els.end.classList.add('skip');
        out.textContent = 'Biết bạn là ai nhưng không đủ quyền: 403 Forbidden. Đăng nhập lại cũng không giúp gì, app nên ẩn nút hoặc báo "không có quyền".';
      } else {
        c.els.authz.classList.add('ok'); c.els.end.classList.add('ok');
        out.textContent = 'Đủ quyền: endpoint chạy, trả 204 No Content.';
      }
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['none', 'Không có token'], ['exp', 'Token hết hạn'], ['ok', 'Token hợp lệ']], tok, function (v) { tok = v; draw(); }, 'Token'), roleSeg));
    root.appendChild(h('div', { class: 'vz-stage' }, c));
    root.appendChild(out);
    draw();
  });
})(window.VZ);
