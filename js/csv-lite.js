/* ==========================================================================
   csv-lite.js — minimal .csv / delimited-text reader (no dependencies).

   Mirrors the interface exposed by xlsx-lite.js so the gamma verification
   feature can consume CSV exports exactly like .xlsx workbooks:

     parse(text, opts?) -> {
       sheetNames: ['Sheet1'],
       sheet: function (nameOrIndex) -> Sheet
     }
     Sheet: { name, maxRow, maxCol, cell(row, col) }
       row/col are 1-based (A1 -> cell(1,1)); cell() returns a Number for
       numeric cells, a String for text cells, or null for empty cells.

   Handles RFC 4180 quoting (quoted delimiters / newlines / doubled quotes),
   UTF-8 (with or without BOM), UTF-16 LE/BE BOM and GB18030 fallback,
   comma / semicolon / tab / pipe delimiter auto-detection.

   Exposes global.CSVLite = { parse, decode, detectDelimiter }.
   ========================================================================== */
(function (global) {
  'use strict';

  var NUM_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;

  function decode(bytes) {
    var u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    /* BOM-aware decoding */
    if (u8.length >= 3 && u8[0] === 0xEF && u8[1] === 0xBB && u8[2] === 0xBF) {
      u8 = u8.subarray(3);
      return new TextDecoder('utf-8').decode(u8);
    }
    if (u8.length >= 2 && u8[0] === 0xFF && u8[1] === 0xFE) {
      return new TextDecoder('utf-16le').decode(u8.subarray(2));
    }
    if (u8.length >= 2 && u8[0] === 0xFE && u8[1] === 0xFF) {
      return new TextDecoder('utf-16be').decode(u8.subarray(2));
    }
    /* strict UTF-8 first; Chinese Excel often exports GBK/GB18030 */
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(u8);
    } catch (e) {
      try { return new TextDecoder('gb18030').decode(u8); } catch (e2) { /* fall through */ }
    }
    var s = '';
    for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
    return s;
  }

  function detectDelimiter(text) {
    /* count candidate delimiters outside quotes on the first non-empty line */
    var start = 0;
    while (start < text.length) {
      var nl = text.indexOf('\n', start);
      var line = nl < 0 ? text.slice(start) : text.slice(start, nl);
      if (line.trim() !== '') {
        var counts = { ',': 0, ';': 0, '\t': 0, '|': 0 };
        var inQ = false;
        for (var i = 0; i < line.length; i++) {
          var ch = line.charAt(i);
          if (ch === '"') { inQ = !inQ; continue; }
          if (!inQ && counts[ch] !== undefined) counts[ch]++;
        }
        var best = ',', bestN = 0;
        ['\t', ';', ',', '|'].forEach(function (d) {
          if (counts[d] > bestN) { best = d; bestN = counts[d]; }
        });
        return best;
      }
      if (nl < 0) break;
      start = nl + 1;
    }
    return ',';
  }

  function toCell(raw) {
    if (raw === undefined || raw === null) return null;
    var s = String(raw).trim();
    if (s === '') return null;
    if (NUM_RE.test(s)) {
      var n = Number(s);
      if (isFinite(n)) return n;
    }
    return s;
  }

  /* split CSV text into an array of records (each an array of raw strings) */
  function splitRecords(text, delim) {
    var records = [];
    var row = [];
    var field = '';
    var inQ = false;
    var n = text.length;
    for (var i = 0; i < n; i++) {
      var ch = text.charAt(i);
      if (inQ) {
        if (ch === '"') {
          if (i + 1 < n && text.charAt(i + 1) === '"') { field += '"'; i++; }
          else inQ = false;
        } else {
          field += ch;
        }
        continue;
      }
      if (ch === '"') {
        if (field === '') inQ = true;
        else field += ch;
      } else if (ch === delim) {
        row.push(field); field = '';
      } else if (ch === '\r') {
        if (i + 1 < n && text.charAt(i + 1) === '\n') i++;
        row.push(field); field = '';
        records.push(row); row = [];
      } else if (ch === '\n') {
        row.push(field); field = '';
        records.push(row); row = [];
      } else {
        field += ch;
      }
    }
    /* flush last line; don't invent an extra row after a trailing newline */
    if (field !== '' || row.length > 0) { row.push(field); records.push(row); }
    return records;
  }

  function Sheet(name, records) {
    this.name = name;
    this._cells = [[null]]; /* 1-based: _cells[row] = array of values (index 0 unused) */
    this.maxRow = 0;
    this.maxCol = 0;
    for (var r = 0; r < records.length; r++) {
      var rec = records[r];
      var vals = [null];
      var any = false;
      for (var c = 0; c < rec.length; c++) {
        var v = toCell(rec[c]);
        vals.push(v);
        if (v !== null) {
          any = true;
          if (c + 1 > this.maxCol) this.maxCol = c + 1;
        }
      }
      this._cells.push(vals);
      if (any && r + 1 > this.maxRow) this.maxRow = r + 1;
    }
  }

  Sheet.prototype.cell = function (row, col) {
    var vals = this._cells[row];
    if (!vals) return null;
    var v = vals[col];
    return v === undefined ? null : v;
  };

  function parse(input, opts) {
    opts = opts || {};
    var text = (input instanceof Uint8Array || input instanceof ArrayBuffer)
      ? decode(input) : String(input);
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    if (!text.trim()) throw new Error('csv: 文件为空');
    var delim = opts.delimiter || detectDelimiter(text);
    var records = splitRecords(text, delim);
    var name = opts.name || 'Sheet1';
    var sh = new Sheet(name, records);
    if (!sh.maxRow) throw new Error('csv: 未找到任何数据');
    return {
      sheetNames: [name],
      delimiter: delim,
      sheet: function (nameOrIndex) {
        if (typeof nameOrIndex === 'number' && nameOrIndex !== 0) {
          throw new Error('csv: 只有一个工作表 "' + name + '"');
        }
        if (typeof nameOrIndex === 'string' && nameOrIndex !== name) {
          throw new Error('csv: no sheet named "' + nameOrIndex + '" (have: ' + name + ')');
        }
        return sh;
      }
    };
  }

  global.CSVLite = {
    parse: parse,
    decode: decode,
    detectDelimiter: detectDelimiter
  };
})(typeof window !== 'undefined' ? window : globalThis);
