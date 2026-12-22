/* Minh hoạ cho trang Oracle SQL. Cần assets/viz.js nạp trước. */
(function (VZ) {
  'use strict';
  if (!VZ) return;
  var h = VZ.h;

  VZ.css('vz-ora', [
    '.vz{--accent-ink:var(--bg,#fff)}',
    '.vzo-tbl{width:100%;border-collapse:collapse;font-size:13px}',
    '.vzo-tbl th,.vzo-tbl td{padding:6px 9px;border-bottom:1px solid var(--vz-line);text-align:left}',
    '.vzo-tbl th{font-size:11.5px;color:var(--vz-muted);font-weight:600;text-transform:uppercase;letter-spacing:.03em}',
    '.vzo-tbl td code,.vzo-sql{font-family:var(--vz-mono);font-size:12.5px}',
    '.vzo-tbl tr.hit td{background:var(--vz-green-s)}',
    '.vzo-tbl tr.unk td{background:var(--vz-amber-s)}',
    '.vzo-tbl tr.bad td{background:var(--vz-red-s)}',
    '.vzo-tbl tr.chg td{background:var(--vz-amber-s);font-weight:600}',
    '.vzo-null{color:var(--vz-muted);font-style:italic}',
    '.vzo-res{font-family:var(--vz-mono);font-size:12px;font-weight:700;white-space:nowrap}',
    '.vzo-res.t{color:var(--vz-green)}.vzo-res.f{color:var(--vz-muted)}.vzo-res.u{color:var(--vz-amber)}',
    '.vzo-sql{display:block;white-space:pre-wrap;overflow-wrap:anywhere;padding:9px 11px;border-radius:9px;background:var(--vz-bg);border:1px solid var(--vz-line);line-height:1.6}',
    '.vzo-sql mark{background:var(--vz-acc-s,rgba(0,0,0,.08));color:inherit;border-radius:4px;padding:0 2px;outline:1.5px solid var(--vz-acc)}',
    '.vzo-res-list{display:flex;flex-wrap:wrap;gap:6px}',
    '.vzo-chip{font-family:var(--vz-mono);font-size:12px;border-radius:7px;padding:3px 8px;border:1.5px solid var(--vz-line);background:var(--vz-bg)}',
    '.vzo-chip.ok{border-color:var(--vz-green);background:var(--vz-green-s)}.vzo-chip.no{border-color:var(--vz-red);background:var(--vz-red-s)}',
    '.vzo-tl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;align-items:start}',
    '.vzo-tl>.hd{font-size:12px;font-weight:700;color:var(--vz-muted);padding:0 2px}',
    '.vzo-step{border:1.5px solid var(--vz-line);border-radius:9px;padding:7px 9px;background:var(--vz-bg);display:grid;gap:4px;min-width:0}',
    '.vzo-step code{font-family:var(--vz-mono);font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere}',
    '.vzo-step span{font-size:12.5px}',
    '.vzo-step.ok{border-color:var(--vz-green)}.vzo-step.wait{border-color:var(--vz-amber);background:var(--vz-amber-s)}.vzo-step.err{border-color:var(--vz-red);background:var(--vz-red-s)}.vzo-step.info{border-style:dashed}',
    '.vzo-gap{min-height:1px}',
    '.vzo-state{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px}'
  ].join(''));

  function cell(v) { return v === null ? h('span', { class: 'vzo-null' }, 'NULL') : h('code', null, "'" + v + "'"); }
  function tri(r) {
    return r === true ? h('span', { class: 'vzo-res t' }, 'TRUE') : r === false ? h('span', { class: 'vzo-res f' }, 'FALSE') : h('span', { class: 'vzo-res u' }, 'UNKNOWN');
  }

  /* ---------- 1. NULL và chuỗi rỗng ---------- */
  VZ.add('d-null', function (root) {
    var ROWS = [[1, 'An', '0901'], [2, 'Bình', ''], [3, 'Chi', null], [4, 'Dũng', '0902']];
    var db = 'ora', qk = 'eq';
    var Q = {
      eq: ["phone = ''", function (v, ora) { return ora ? null : v === null ? null : v === ''; }],
      isnull: ['phone IS NULL', function (v) { return v === null; }],
      ne: ["phone <> '0901'", function (v) { return v === null ? null : v !== '0901'; }],
      nvl: ["NVL(phone, '-') <> '0901'", function (v) { return (v === null ? '-' : v) !== '0901'; }],
      len: ['LENGTH(phone) = 0', function (v) { return v === null ? null : v.length === 0; }]
    };
    var sql = h('code', { class: 'vzo-sql' }), box = h('div'), out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    function draw() {
      var ora = db === 'ora', q = Q[qk], n = 0;
      sql.textContent = "INSERT INTO contacts VALUES (2, 'Bình', '');\n\nSELECT * FROM contacts WHERE " + (ora || qk !== 'nvl' ? q[0] : q[0].replace('NVL', 'COALESCE')) + ';';
      var tb = h('tbody');
      ROWS.forEach(function (r) {
        var v = ora && r[2] === '' ? null : r[2], res = q[1](v, ora);
        if (res === true) n++;
        tb.appendChild(h('tr', { class: res === true ? 'hit' : res === null ? 'unk' : '' },
          h('td', null, String(r[0])), h('td', null, r[1]), h('td', null, cell(v)), h('td', null, tri(res))));
      });
      VZ.clear(box).appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'vzo-tbl' },
        h('thead', null, h('tr', null, h('th', null, 'id'), h('th', null, 'name'), h('th', null, 'phone đã lưu'), h('th', null, 'điều kiện'))), tb)));
      var msg = n + ' dòng được trả về. ';
      if (qk === 'eq') msg += ora ? "Ở Oracle, '' được hiểu là NULL nên so sánh luôn ra UNKNOWN: không bao giờ có dòng nào." : "Ở đây '' và NULL là hai thứ khác nhau, nên dòng Bình khớp.";
      else if (qk === 'isnull') msg += ora ? 'Oracle đã lưu số điện thoại rỗng của Bình thành NULL, nên cả Bình và Chi đều khớp.' : 'Chỉ Chi khớp; Bình có chuỗi rỗng chứ không phải NULL.';
      else if (qk === 'ne') msg += 'Dòng có NULL cho kết quả UNKNOWN và bị loại, dù trực giác nói "không có số thì khác 0901".';
      else if (qk === 'nvl') msg += 'Đổi NULL thành giá trị thay thế trước khi so sánh, nên dòng thiếu số không bị rơi mất.';
      else msg += ora ? "LENGTH('') ở Oracle là NULL, nên không bao giờ bằng 0." : 'Chuỗi rỗng có độ dài 0.';
      out.textContent = msg;
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['ora', 'Oracle'], ['other', 'SQL Server / PostgreSQL']], db, function (v) { db = v; draw(); }, 'Database')));
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg(Object.keys(Q).map(function (k) { return [k, Q[k][0]]; }), qk, function (v) { qk = v; draw(); }, 'Điều kiện')));
    root.appendChild(sql);
    root.appendChild(h('div', { class: 'vz-stage' }, box));
    root.appendChild(h('div', { class: 'vz-legend' },
      h('span', null, h('i', { style: { background: 'var(--vz-green)' } }), 'TRUE: dòng được lấy'),
      h('span', null, h('i', { style: { background: 'var(--vz-amber)' } }), 'UNKNOWN: bị loại như FALSE')));
    root.appendChild(out);
    draw();
  });

  /* ---------- 2. ROWNUM ---------- */
  VZ.add('d-rownum', function (root) {
    var BASE = [[1, 120], [2, 900], [3, 340], [4, 760], [5, 50], [6, 980], [7, 410]];
    var SHUF = [[6, 980], [3, 340], [5, 50], [1, 120], [7, 410], [2, 900], [4, 760]];
    var qk = 'naive', shuffled = false;
    var Q = {
      naive: 'SELECT order_id, total FROM orders\nWHERE  ROWNUM <= 3\nORDER  BY total DESC;',
      inner: 'SELECT * FROM (\n  SELECT order_id, total FROM orders ORDER BY total DESC\n) WHERE ROWNUM <= 3;',
      fetch: 'SELECT order_id, total FROM orders\nORDER  BY total DESC\nFETCH  FIRST 3 ROWS ONLY;',
      eq2: 'SELECT order_id, total FROM orders\nWHERE  ROWNUM = 2;'
    };
    var sql = h('code', { class: 'vzo-sql' }), phys = h('div'), res = h('div', { class: 'vzo-res-list' }), out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    function draw() {
      var rows = shuffled ? SHUF : BASE, picked = [], result = [];
      sql.textContent = Q[qk];
      if (qk === 'naive') { picked = rows.slice(0, 3); result = picked.slice().sort(function (a, b) { return b[1] - a[1]; }); }
      else if (qk === 'eq2') { picked = []; result = []; }
      else { result = rows.slice().sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3); picked = result; }
      var best = BASE.slice().sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3).map(function (r) { return r[0]; });
      var tb = h('tbody');
      rows.forEach(function (r, i) {
        var on = picked.indexOf(r) >= 0;
        tb.appendChild(h('tr', { class: on ? 'hit' : '' }, h('td', null, String(i + 1)), h('td', null, String(r[0])), h('td', null, r[1] + ' 000 đ')));
      });
      VZ.clear(phys).appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'vzo-tbl' },
        h('thead', null, h('tr', null, h('th', null, 'thứ tự đọc ra'), h('th', null, 'order_id'), h('th', null, 'total'))), tb)));
      VZ.clear(res);
      if (!result.length) res.appendChild(h('span', { class: 'vz-muted' }, '(không có dòng nào)'));
      result.forEach(function (r) { res.appendChild(h('span', { class: 'vzo-chip ' + (best.indexOf(r[0]) >= 0 ? 'ok' : 'no') }, '#' + r[0] + ' · ' + r[1] + 'k')); });
      out.textContent = qk === 'naive' ? 'Oracle lấy 3 dòng ĐẦU TIÊN nó đọc được, rồi mới sắp xếp 3 dòng đó. Kết quả sai, và đổi theo thứ tự lưu trên đĩa: bật lựa chọn bên trên để thấy.'
        : qk === 'eq2' ? 'Dòng đầu tiên đọc ra được gán ROWNUM = 1, không thỏa "= 2" nên bị loại; dòng kế tiếp lại được gán 1. Không dòng nào lên được số 2.'
        : 'Sắp xếp toàn bộ trước, rồi mới cắt 3 dòng: luôn ra đúng 980, 900, 760 dù dữ liệu lưu theo thứ tự nào.';
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['naive', 'ROWNUM rồi ORDER BY'], ['inner', 'ORDER BY ở trong'], ['fetch', 'FETCH FIRST'], ['eq2', 'ROWNUM = 2']], qk, function (v) { qk = v; draw(); }, 'Cách viết')));
    root.appendChild(h('div', { class: 'vz-row' }, VZ.check('Thứ tự lưu trên đĩa đã đổi (sau nhiều lần xóa, chèn)', false, function (v) { shuffled = v; draw(); })));
    root.appendChild(sql);
    root.appendChild(h('div', { class: 'vz-split', style: { gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))' } },
      h('div', { class: 'vz-stage vz-col' }, h('span', { class: 'vz-lbl' }, 'Bảng orders'), phys),
      h('div', { class: 'vz-stage vz-col', style: { alignContent: 'start' } }, h('span', { class: 'vz-lbl' }, 'Kết quả (xanh = đúng top 3)'), res)));
    root.appendChild(out);
    draw();
  });

  /* ---------- 3. BindByName ---------- */
  VZ.add('d-bind', function (root) {
    var byName = false, order = 'rev';
    var code = h('code', { class: 'vzo-sql' }), bind = h('code', { class: 'vzo-sql' }), box = h('div'), out = h('p', { class: 'vz-out', 'aria-live': 'polite' });
    function draw() {
      var adds = order === 'rev' ? [['id', 7], ['stock', 50]] : [['stock', 50], ['id', 7]];
      code.textContent = 'cmd.CommandText = "UPDATE products SET stock = :stock WHERE product_id = :id";\ncmd.BindByName = ' + byName + ';\n' +
        adds.map(function (a) { return 'cmd.Parameters.Add("' + a[0] + '", OracleDbType.Int32).Value = ' + a[1] + ';'; }).join('\n');
      var stock, id;
      if (byName) { stock = 50; id = 7; } else { stock = adds[0][1]; id = adds[1][1]; }
      bind.textContent = ':stock ← ' + stock + (byName ? '  (theo tên "stock")' : '  (tham số thứ 1 được thêm)') + '\n:id    ← ' + id + (byName ? '  (theo tên "id")' : '  (tham số thứ 2 được thêm)');
      var data = [[7, 'Bút bi', 12], [50, 'Máy in', 3]];
      var tb = h('tbody');
      data.forEach(function (r) {
        var hit = r[0] === id, wrong = hit && id !== 7;
        tb.appendChild(h('tr', { class: hit ? (wrong ? 'bad' : 'hit') : '' }, h('td', null, String(r[0])), h('td', null, r[1]),
          h('td', null, hit ? r[2] + ' → ' + stock : String(r[2]))));
      });
      VZ.clear(box).appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'vzo-tbl' },
        h('thead', null, h('tr', null, h('th', null, 'product_id'), h('th', null, 'name'), h('th', null, 'stock'))), tb)));
      out.textContent = id === 7
        ? (byName ? 'Đúng: gán theo tên, thứ tự Add không quan trọng.' : 'Chạy đúng, nhưng chỉ vì may mắn thêm tham số đúng thứ tự xuất hiện trong SQL. Ai đó sắp xếp lại các dòng Add là hỏng.')
        : 'Sai mà không báo lỗi: Oracle gán theo thứ tự, nên sửa tồn kho của sản phẩm 50 thành 7. Nếu hai tham số khác kiểu, bạn sẽ gặp ORA-01722 thay vì dữ liệu hỏng.';
    }
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['rev', 'Add id trước'], ['same', 'Add stock trước']], order, function (v) { order = v; draw(); }, 'Thứ tự Add'),
      VZ.check('BindByName = true', false, function (v) { byName = v; draw(); })));
    root.appendChild(code);
    root.appendChild(h('span', { class: 'vz-lbl' }, 'Oracle nhận'));
    root.appendChild(bind);
    root.appendChild(h('div', { class: 'vz-stage' }, box));
    root.appendChild(out);
    draw();
  });

  /* ---------- 4. Hai phiên ---------- */
  VZ.add('d-sessions', function (root) {
    var S = {
      commit: {
        a: 'SQL Developer của bạn', b: 'API', start: 10,
        steps: [
          ['A', 'UPDATE products SET stock = 5\nWHERE product_id = 7;', '1 dòng được sửa. Chưa commit: dòng 7 đang bị khóa.', 'info', 10],
          ['B', 'SELECT stock FROM products\nWHERE product_id = 7;', 'Thấy 10: bản đã commit gần nhất. Đọc không bị chặn.', 'ok', 10],
          ['B', 'UPDATE products SET stock = stock - 1\nWHERE product_id = 7;', '⏳ Đang chờ khóa… request API treo, client chờ tới khi timeout.', 'wait', 10],
          ['A', 'COMMIT;', 'Lưu stock = 5, nhả khóa.', 'ok', 5],
          ['B', '(câu UPDATE đang chờ chạy tiếp)', 'Xong: stock = 4. API trả lời sau bao lâu A chần chừ.', 'ok', 4]
        ],
        end: 'Người đọc không bị chặn, người ghi cùng dòng thì phải chờ. Thử nghiệm xong trong SQL Developer: COMMIT hoặc ROLLBACK ngay.'
      },
      nowait: {
        a: 'Request 1', b: 'Request 2', start: 10,
        steps: [
          ['A', 'SELECT stock FROM products\nWHERE product_id = 7\nFOR UPDATE;', 'Thấy 10 và khóa dòng 7.', 'info', 10],
          ['B', 'SELECT stock FROM products\nWHERE product_id = 7\nFOR UPDATE NOWAIT;', 'ORA-00054: resource busy. Không chờ, báo lỗi ngay.', 'err', 10],
          ['A', 'UPDATE products SET stock = 9\nWHERE product_id = 7;\nCOMMIT;', 'Lưu stock = 9, nhả khóa.', 'ok', 9]
        ],
        end: 'NOWAIT hợp khi thà báo "đang bận, thử lại" còn hơn để request treo. Trả 409 cho client.'
      },
      lost: {
        a: 'Request 1', b: 'Request 2', start: 10,
        steps: [
          ['A', 'SELECT stock FROM products\nWHERE product_id = 7;', 'Thấy 10. C# tính 10 - 1 = 9.', 'info', 10],
          ['B', 'SELECT stock FROM products\nWHERE product_id = 7;', 'Cũng thấy 10. C# cũng tính ra 9.', 'info', 10],
          ['A', 'UPDATE products SET stock = 9\nWHERE product_id = 7;\nCOMMIT;', 'Lưu 9.', 'ok', 9],
          ['B', 'UPDATE products SET stock = 9\nWHERE product_id = 7;\nCOMMIT;', 'Lưu 9 đè lên. Bán 2 cái mà tồn kho chỉ giảm 1.', 'err', 9]
        ],
        end: 'Không có lỗi nào, chỉ có số sai. Sửa: để database tự trừ (SET stock = stock - 1), hoặc kiểm tra version_no, hoặc SELECT … FOR UPDATE.'
      }
    };
    var sk = 'commit', i = 0, grid = h('div', { class: 'vzo-tl' }), state = h('div', { class: 'vzo-state' }), out = h('p', { class: 'vz-out', 'aria-live': 'polite' }), next, back;
    function draw() {
      var sc = S[sk], val = i ? sc.steps[i - 1][4] : sc.start;
      VZ.clear(grid);
      grid.appendChild(h('div', { class: 'hd' }, 'Phiên A · ' + sc.a));
      grid.appendChild(h('div', { class: 'hd' }, 'Phiên B · ' + sc.b));
      sc.steps.slice(0, i).forEach(function (st) {
        var box = h('div', { class: 'vzo-step ' + st[3] + ' vz-in' }, h('code', null, st[1]), h('span', null, st[2]));
        if (st[0] === 'A') { grid.appendChild(box); grid.appendChild(h('div', { class: 'vzo-gap' })); }
        else { grid.appendChild(h('div', { class: 'vzo-gap' })); grid.appendChild(box); }
      });
      VZ.clear(state).appendChild(h('span', null, 'Giá trị đã commit của stock (dòng 7): '));
      state.appendChild(h('b', null, String(val)));
      next.disabled = i >= sc.steps.length;
      back.disabled = i === 0;
      out.textContent = i >= sc.steps.length ? sc.end : 'Bấm "Bước tiếp" để chạy câu lệnh kế tiếp.';
    }
    next = VZ.btn('Bước tiếp ▶', function () { i++; draw(); }, true);
    back = VZ.btn('Làm lại', function () { i = 0; draw(); });
    root.appendChild(h('div', { class: 'vz-row' },
      VZ.seg([['commit', 'Quên COMMIT'], ['nowait', 'FOR UPDATE NOWAIT'], ['lost', 'Mất cập nhật']], sk, function (v) { sk = v; i = 0; draw(); }, 'Tình huống'),
      next, back));
    root.appendChild(h('div', { class: 'vz-stage vz-col' }, state, grid));
    root.appendChild(out);
    draw();
  });
})(window.VZ);
