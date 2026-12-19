(() => {
  "use strict";

  const gates = {
    AND: (a, b) => a & b,
    OR: (a, b) => a | b,
    XOR: (a, b) => a ^ b,
    NAND: (a, b) => 1 - (a & b),
    NOR: (a, b) => 1 - (a | b),
    XNOR: (a, b) => 1 - (a ^ b),
    NOT: (a) => 1 - a,
  };
  const pairs = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const triples = pairs.flatMap(([a, b]) => [[a, b, 0], [a, b, 1]]);

  const rules = {
    AND: "Keluaran 1 hanya jika A dan B sama-sama 1.",
    OR: "Keluaran 1 jika setidaknya satu masukan 1.",
    NOT: "Membalik masukan: 0 jadi 1, 1 jadi 0.",
    XOR: "Keluaran 1 jika tepat satu masukan 1 (A dan B berbeda).",
    NAND: "Kebalikan AND: keluaran 0 hanya jika A dan B sama-sama 1.",
    NOR: "Kebalikan OR: keluaran 1 hanya jika A dan B sama-sama 0.",
    XNOR: "Kebalikan XOR: keluaran 1 jika A dan B sama.",
  };

  // [bentuk dasar, garis ganda di belakang (XOR), gelembung pembalik (NOT)]
  const shapes = { AND: ["AND", 0, 0], OR: ["OR", 0, 0], XOR: ["OR", 1, 0], NAND: ["AND", 0, 1], NOR: ["OR", 0, 1], XNOR: ["OR", 1, 1], NOT: ["NOT", 0, 1] };
  const outlines = {
    AND: { d: "M20 8H50A22 22 0 0 1 50 52H20Z", tip: 72, inX: 20 },
    OR: { d: "M20 8Q52 8 74 30Q52 52 20 52Q34 30 20 8Z", tip: 74, inX: 25 },
    NOT: { d: "M20 10V50L66 30Z", tip: 66, inX: 20 },
  };

  const wire = (x1, y1, x2, y2, bit) =>
    `<line class="w" data-on="${bit === undefined ? "" : bit === 1}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const route = (points, bit) => points.slice(1).map((p, i) => wire(points[i][0], points[i][1], p[0], p[1], bit)).join("");
  const dot = (x, y, bit) => `<circle class="dot w-dot" data-on="${bit === undefined ? "" : bit === 1}" cx="${x}" cy="${y}" r="3"/>`;
  const label = (x, y, content, anchor = "end") => `<text x="${x}" y="${y + 4}" text-anchor="${anchor}">${content}</text>`;

  // Badan gerbang pada koordinat lokal (masukan di y 20 dan 40, keluaran di y 30).
  // Mengembalikan gambar badan, titik akhir kabel masukan (stop), dan titik awal kabel keluaran (outStart).
  function gateBody(name, x = 0, y = 0) {
    const [base, double, bubble] = shapes[name];
    const { d, tip, inX } = outlines[base];
    const svg = `<g transform="translate(${x} ${y})">
      ${double ? '<path class="gate-line" d="M12 8Q26 30 12 52"/>' : ""}
      <path class="gate-body" d="${d}"/>
      ${bubble ? `<circle class="gate-body" cx="${tip + 5}" cy="30" r="5"/>` : ""}</g>`;
    return { svg, stop: x + (double ? inX - 7 : inX), outStart: x + tip + (bubble ? 10 : 0) };
  }

  // Simbol satu gerbang. Bit a/b/y opsional: bila diberikan, kabel menyala sesuai nilainya.
  function gateSvg(name, a, b, y, labels = {}) {
    const unary = name === "NOT";
    const { svg, stop, outStart } = gateBody(name);
    const inputs = unary
      ? wire(-10, 30, stop, 30, a) + label(-14, 30, labels.in1 || "A")
      : wire(-10, 20, stop, 20, a) + wire(-10, 40, stop, 40, b) +
        label(-14, 20, labels.in1 || "A") + label(-14, 40, labels.in2 || "B");
    return `<svg class="gate-svg" width="200" viewBox="0 0 200 60" role="img" aria-label="Gerbang ${name}">
      <g transform="translate(44 0)">
        ${inputs}${wire(outStart, 30, 104, 30, y)}${svg}${label(108, 30, labels.out || "Y", "start")}
      </g></svg>`;
  }

  // Rangkaian Sesi 2: gerbang pertama (A, B) -> T, lalu gerbang kedua (T, Jadwal) -> Y, dengan kabel penghubung.
  function chainSvg(first, second, a, b, schedule, t, y) {
    const g1 = gateBody(first, 50, 0);
    const g2 = gateBody(second, 200, 40);
    return `<svg class="gate-svg" width="390" viewBox="-30 0 390 100" role="img" aria-label="Gerbang ${first} menuju gerbang ${second}">
      ${wire(18, 20, g1.stop, 20, a)}${label(14, 20, "A")}
      ${wire(18, 40, g1.stop, 40, b)}${label(14, 40, "B")}
      ${route([[g1.outStart, 30], [180, 30], [180, 60], [g2.stop, 60]], t)}${label(g1.outStart + 6, 20, "T", "start")}
      ${wire(18, 80, g2.stop, 80, schedule)}${label(14, 80, "Jadwal")}
      ${wire(g2.outStart, 70, 314, 70, y)}${label(318, 70, "Y", "start")}
      ${g1.svg}${g2.svg}</svg>`;
  }

  // Penjumlah setengah: A dan B masuk ke XOR (jumlah) dan AND (simpanan) sekaligus.
  function halfAdderSvg(a, b, sum, carry, xorName = "XOR", andName = "AND") {
    const g1 = gateBody(xorName, 70, 0);
    const g2 = gateBody(andName, 70, 70);
    return `<svg class="gate-svg" width="300" viewBox="0 0 300 130" role="img" aria-label="Penjumlah setengah: XOR dan AND">
      ${route([[18, 20], [g1.stop, 20]], a)}${route([[40, 20], [40, 90], [g2.stop, 90]], a)}${dot(40, 20, a)}${label(14, 20, "A")}
      ${route([[18, 40], [g1.stop, 40]], b)}${route([[52, 40], [52, 110], [g2.stop, 110]], b)}${dot(52, 40, b)}${label(14, 40, "B")}
      ${wire(g1.outStart, 30, 210, 30, sum)}${label(214, 30, "Jumlah", "start")}
      ${wire(g2.outStart, 100, 210, 100, carry)}${label(214, 100, "Simpanan", "start")}
      ${g1.svg}${g2.svg}</svg>`;
  }

  // Penjumlah penuh dari lima gerbang (dua XOR, dua AND, satu OR). Bit opsional untuk menyalakan kabel.
  function fullAdderSvg(a, b, cin) {
    const p = a === undefined ? undefined : gates.XOR(a, b);
    const q = a === undefined ? undefined : gates.AND(a, b);
    const r = a === undefined ? undefined : gates.AND(p, cin);
    const sum = a === undefined ? undefined : gates.XOR(p, cin);
    const cout = a === undefined ? undefined : gates.OR(q, r);
    const x1 = gateBody("XOR", 50, 0), and1 = gateBody("AND", 50, 110);
    const x2 = gateBody("XOR", 210, 40), and2 = gateBody("AND", 210, 160);
    const or = gateBody("OR", 330, 130);
    return `<svg class="gate-svg" width="620" viewBox="-80 0 620 215" role="img" aria-label="Penjumlah penuh: dua XOR, dua AND, satu OR">
      ${route([[18, 20], [x1.stop, 20]], a)}${route([[30, 20], [30, 130], [and1.stop, 130]], a)}${dot(30, 20, a)}${label(14, 20, "A")}
      ${route([[18, 40], [x1.stop, 40]], b)}${route([[42, 40], [42, 150], [and1.stop, 150]], b)}${dot(42, 40, b)}${label(14, 40, "B")}
      ${route([[18, 80], [x2.stop, 80]], cin)}${route([[190, 80], [190, 200], [and2.stop, 200]], cin)}${dot(190, 80, cin)}${label(14, 80, "Simpanan masuk")}
      ${route([[x1.outStart, 30], [170, 30], [170, 180], [and2.stop, 180]], p)}${wire(170, 60, x2.stop, 60, p)}${dot(170, 60, p)}${label(x1.outStart + 4, 22, "P", "start")}
      ${route([[and1.outStart, 140], [310, 140], [310, 150], [or.stop, 150]], q)}
      ${route([[and2.outStart, 190], [320, 190], [320, 170], [or.stop, 170]], r)}
      ${wire(x2.outStart, 70, 440, 70, sum)}${label(444, 70, "Jumlah", "start")}
      ${wire(or.outStart, 160, 440, 160, cout)}${label(444, 160, "Simpanan keluar", "start")}
      ${x1.svg}${and1.svg}${x2.svg}${and2.svg}${or.svg}</svg>`;
  }

  // Empat penjumlah penuh berjajar. Kolom 8 di kiri, kolom 1 di kanan; simpanan mengalir ke kiri.
  function adderBlocksSvg(a, b, carryIn, sum, carryOut) {
    const names = [8, 4, 2, 1];
    const boxes = names.map((value, i) => {
      const x = 60 + i * 110;
      const leftCarry = i === 0 ? carryOut : carryIn[i - 1];
      return `${wire(x + 20, 10, x + 20, 44, a[i])}${wire(x + 50, 10, x + 50, 44, b[i])}
        ${label(x + 20, 4, "A", "middle")}${label(x + 50, 4, "B", "middle")}
        ${wire(x - 40, 75, x, 75, leftCarry)}
        ${wire(x + 35, 106, x + 35, 136, sum[i])}${label(x + 35, 146, `Jumlah ${value}`, "middle")}
        <rect class="gate-body" x="${x}" y="44" width="70" height="62" rx="6"/>
        ${label(x + 35, 70, "FA", "middle")}${label(x + 35, 90, `kolom ${value}`, "middle")}`;
    }).join("");
    const rightX = 60 + 3 * 110 + 70;
    return `<svg class="gate-svg" width="540" viewBox="0 0 540 160" role="img" aria-label="Empat penjumlah penuh berjajar">
      ${boxes}${wire(rightX, 75, rightX + 30, 75, 0)}${label(rightX + 34, 75, "0", "start")}
      ${label(22, 62, "16", "start")}</svg>`;
  }


  function explain(name, a, b) {
    const y = gates[name](a, b);
    const flipped = { NAND: "AND", NOR: "OR", XNOR: "XOR" }[name];
    if (name === "NOT") return `A = ${a}. NOT membalik masukan, jadi hasilnya ${y}.`;
    if (flipped) return `${flipped} untuk ${a} dan ${b} bernilai ${gates[flipped](a, b)}. ${name} membaliknya menjadi ${y}.`;
    const ones = a + b;
    const who = a ? "A" : "B";
    if (name === "AND") {
      if (ones === 2) return "A dan B sama-sama 1, jadi AND = 1.";
      if (ones === 1) return `Hanya ${who} yang 1. AND butuh keduanya 1, jadi hasilnya 0.`;
      return "A dan B sama-sama 0. AND butuh keduanya 1, jadi hasilnya 0.";
    }
    if (name === "OR") {
      if (ones === 2) return "A dan B sama-sama 1. OR cukup butuh satu yang 1, jadi hasilnya 1.";
      if (ones === 1) return `${who} bernilai 1. OR cukup butuh satu yang 1, jadi hasilnya 1.`;
      return "A dan B sama-sama 0. Tidak ada yang 1, jadi OR = 0.";
    }
    return ones === 1 ? `A dan B berbeda (hanya ${who} yang 1), jadi XOR = 1.` : `A dan B sama (${a}), XOR butuh yang berbeda, jadi hasilnya 0.`;
  }

  function miniTable(name) {
    const unary = name === "NOT";
    const rows = (unary ? [[0], [1]] : pairs)
      .map(([a, b]) => `<tr><td>${a}</td>${unary ? "" : `<td>${b}</td>`}<td class="y" data-on="${gates[name](a, b) === 1}">${gates[name](a, b)}</td></tr>`)
      .join("");
    return `<table class="mini-table"><thead><tr><th>A</th>${unary ? "" : "<th>B</th>"}<th>Y</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function symbolCard(name) {
    return `<figure class="symbol-card">
      <figcaption><strong>${name}</strong></figcaption>
      ${gateSvg(name)}
      <p>${rules[name]}</p>
      ${miniTable(name)}
    </figure>`;
  }

  function setBit(button, bit) {
    button.textContent = bit;
    button.setAttribute("aria-pressed", String(bit === 1));
  }

  function bindInputs(lab, update) {
    const buttons = [...lab.querySelectorAll("[data-input]")];
    const values = () => buttons.map((button) => Number(button.getAttribute("aria-pressed") === "true"));
    const refresh = () => update(...values());

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const bit = 1 - Number(button.getAttribute("aria-pressed") === "true");
        setBit(button, bit);
        refresh();
      });
    });
    lab.querySelectorAll("select").forEach((select) => select.addEventListener("change", refresh));
    refresh();
    return refresh;
  }

  function bitButton(label, key) {
    return `<button type="button" data-input="${key}" aria-label="${label}" aria-pressed="false">0</button>`;
  }

  function input(label, key) {
    return `<span class="lab-input">${label} ${bitButton(label, key)}</span>`;
  }

  function picker(label, includeNot = false) {
    const options = Object.keys(gates).filter((name) => includeNot || name !== "NOT");
    return `<label>${label} <select>${options.map((name) => `<option>${name}</option>`).join("")}</select></label>`;
  }

  function preview(lab) {
    const output = lab.querySelector("[data-result]");
    const expression = lab.querySelector("[data-expression]");
    bindInputs(lab, (a, b) => {
      const y = gates.AND(a, b);
      output.value = y;
      output.dataset.on = String(y === 1);
      expression.textContent = `${a} AND ${b} = ${y}`;
      const bits = { a, b, y };
      lab.querySelectorAll("[data-wire]").forEach((wire) => {
        wire.dataset.on = String(bits[wire.dataset.wire] === 1);
      });
    });
  }

  function simulator(lab) {
    lab.innerHTML = `
      <div class="lab-controls">${picker("Gerbang", true)} ${input("Input A", "a")} ${input("Input B", "b")}</div>
      <div class="gate-diagram"></div>
      <p class="lab-result" role="status"></p>
      <p class="lab-explain"></p>
      <table><caption>Tabel kebenaran</caption><thead></thead><tbody></tbody></table>`;
    const select = lab.querySelector("select");
    const diagram = lab.querySelector(".gate-diagram");
    const result = lab.querySelector("[role=status]");
    const explanation = lab.querySelector(".lab-explain");
    const head = lab.querySelector("thead");
    const body = lab.querySelector("tbody");
    bindInputs(lab, (a, b) => {
      const name = select.value;
      const unary = name === "NOT";
      lab.querySelector('[data-input="b"]').parentElement.hidden = unary;
      const expression = unary ? `NOT ${a}` : `${a} ${name} ${b}`;
      result.textContent = `${expression} = ${gates[name](a, b)}`;
      diagram.innerHTML = gateSvg(name, a, unary ? undefined : b, gates[name](a, b));
      explanation.textContent = explain(name, a, b);
      head.innerHTML = `<tr><th scope="col">A</th>${unary ? "" : '<th scope="col">B</th>'}<th scope="col">Y (hasil)</th></tr>`;
      const rows = unary ? [[0], [1]] : pairs;
      body.innerHTML = rows.map(([left, right]) => {
        const active = left === a && (unary || right === b);
        const y = gates[name](left, right);
        return `<tr class="${active ? "active" : ""}"${active ? ' aria-current="true"' : ""}><td>${left}</td>${unary ? "" : `<td>${right}</td>`}<td class="y" data-on="${y === 1}">${y}</td></tr>`;
      }).join("");
    });
  }

  function switches(lab) {
    lab.innerHTML = `
      <div class="lab-controls">${input("Sakelar A", "a")} ${input("Sakelar B", "b")}</div>
      <div class="switch-paths">
        <div class="switch-path">
          <strong>Sakelar tunggal</strong>
          <span class="switch-wiring" data-wire="single"><b>A</b></span>
          <span class="lab-signal" data-lamp="single"></span>
        </div>
        <div class="switch-path">
          <strong>Seri</strong>
          <span class="switch-wiring" data-wire="series"><b>A</b><b>B</b></span>
          <span class="lab-signal" data-lamp="series"></span>
        </div>
        <div class="switch-path">
          <strong>Paralel</strong>
          <span class="switch-branches">
            <span class="switch-wiring" data-wire="a"><b>A</b></span>
            <span class="switch-wiring" data-wire="b"><b>B</b></span>
          </span>
          <span class="lab-signal" data-lamp="parallel"></span>
        </div>
      </div>
      <p class="lab-result" role="status"></p>`;
    const status = lab.querySelector(".lab-result");
    const label = (bit) => bit ? "menyala" : "padam";
    bindInputs(lab, (a, b) => {
      const bits = { a, b, single: a, series: gates.AND(a, b), parallel: gates.OR(a, b) };
      lab.querySelectorAll("[data-lamp]").forEach((lamp) => {
        const bit = bits[lamp.dataset.lamp];
        lamp.textContent = bit;
        lamp.dataset.on = String(bit === 1);
      });
      lab.querySelectorAll("[data-wire]").forEach((wire) => {
        wire.dataset.on = String(bits[wire.dataset.wire] === 1);
      });
      status.textContent = `Sakelar tunggal ${label(a)} · Seri ${label(bits.series)} · Paralel ${label(bits.parallel)}`;
    });
  }

  function halfAdder(lab) {
    lab.innerHTML = `
      <div class="lab-controls">${input("Input A", "a")} ${input("Input B", "b")}</div>
      <div class="gate-diagram"></div>
      <p class="lab-signals">Jumlah <span class="lab-signal" data-sum></span> · Simpanan <span class="lab-signal" data-carry></span></p>
      <p class="lab-result" role="status"></p>`;

    const sum = lab.querySelector("[data-sum]");
    const carry = lab.querySelector("[data-carry]");
    const diagram = lab.querySelector(".gate-diagram");
    const status = lab.querySelector(".lab-result");
    bindInputs(lab, (a, b) => {
      const total = gates.XOR(a, b);
      const saved = gates.AND(a, b);
      diagram.innerHTML = halfAdderSvg(a, b, total, saved);
      sum.textContent = total;
      carry.textContent = saved;
      sum.dataset.on = String(total === 1);
      carry.dataset.on = String(saved === 1);
      status.textContent = `${a} + ${b} = ${saved}${total}₂ · Jumlah ${total} · Simpanan ${saved}`;
    });
  }

  function fourBitAdder(lab) {
    const weights = [8, 4, 2, 1];
    const inputRow = (letter) => `
      <tr><th scope="row">Bilangan ${letter}</th><td aria-label="Tidak berlaku">—</td>
      ${weights.map((weight) => `<td>${bitButton(`${letter}, nilai ${weight}`, `${letter}-${weight}`)}</td>`).join("")}</tr>`;
    lab.innerHTML = `
      <table class="adder-table">
        <caption>Penjumlahan biner per kolom</caption>
        <thead><tr><th scope="col">Posisi</th><th scope="col">16</th>
        ${weights.map((weight) => `<th scope="col">${weight}</th>`).join("")}</tr></thead>
        <tbody>
          ${inputRow("A")}${inputRow("B")}
          <tr><th scope="row">Simpanan masuk</th><td aria-label="Tidak berlaku">—</td>
          ${weights.map(() => '<td><span class="lab-signal" data-carry-in>0</span></td>').join("")}</tr>
          <tr><th scope="row">Hasil</th>
          ${[16, ...weights].map(() => '<td><span class="lab-signal" data-sum-bit>0</span></td>').join("")}</tr>
        </tbody>
      </table>
      <div class="gate-diagram adder-blocks"></div>
      <div class="lab-controls adder-presets" aria-label="Contoh penjumlahan">
        <button type="button" data-example="1,1">1 + 1</button>
        <button type="button" data-example="7,1">7 + 1</button>
        <button type="button" data-example="15,1">15 + 1</button>
        <button type="button" data-example="0,0">Bersihkan</button>
      </div>
      <p class="lab-result" role="status"></p>`;

    const carryCells = [...lab.querySelectorAll("[data-carry-in]")];
    const sumCells = [...lab.querySelectorAll("[data-sum-bit]")];
    const buttons = [...lab.querySelectorAll("[data-input]")];
    const status = lab.querySelector(".lab-result");
    const blocks = lab.querySelector(".adder-blocks");
    const displayBit = (cell, bit) => {
      cell.textContent = bit;
      cell.dataset.on = String(bit === 1);
    };
    const refresh = bindInputs(lab, (...bits) => {
      const a = bits.slice(0, 4);
      const b = bits.slice(4);
      const carryIn = [0, 0, 0, 0];
      const sum = [0, 0, 0, 0];
      let carry = 0;
      for (let index = weights.length - 1; index >= 0; index--) {
        const partial = gates.XOR(a[index], b[index]);
        carryIn[index] = carry;
        sum[index] = gates.XOR(partial, carry);
        carry = gates.OR(gates.AND(a[index], b[index]), gates.AND(partial, carry));
      }
      const result = [carry, ...sum];
      carryCells.forEach((cell, index) => displayBit(cell, carryIn[index]));
      sumCells.forEach((cell, index) => displayBit(cell, result[index]));
      blocks.innerHTML = adderBlocksSvg(a, b, carryIn, sum, carry);
      const decimal = parseInt(result.join(""), 2);
      const overflow = carry ? " Luapan. Hasil memerlukan bit kelima bernilai 16." : "";
      status.textContent = `${a.join("")}₂ + ${b.join("")}₂ = ${result.join("")}₂ (${decimal}).${overflow}`;
    });
    lab.querySelectorAll("[data-example]").forEach((preset) => {
      preset.addEventListener("click", () => {
        const values = preset.dataset.example.split(",").map(Number);
        buttons.forEach((button, index) => {
          setBit(button, Number((values[Math.floor(index / 4)] & weights[index % 4]) !== 0));
        });
        refresh();
      });
    });
  }

  function practice(lab, adder) {
    const labels = adder ? ["Gerbang jumlah", "Gerbang simpanan"] : ["Gerbang sensor", "Gerbang akhir"];
    lab.innerHTML = `
      <div class="lab-controls">${input("Input A", "a")} ${input("Input B", "b")} ${adder ? "" : input("Jadwal", "schedule")}</div>
      <div class="lab-controls">${labels.map((label) => picker(label)).join("")}</div>
      <div class="gate-diagram"></div>
      <p class="lab-result" role="status"></p>
      <button class="lab-check" type="button">Periksa ${adder ? "penjumlah" : "rangkaian"}</button>
      <p class="lab-feedback" role="status"></p>`;

    const [first, second] = lab.querySelectorAll("select");
    const result = lab.querySelector(".lab-result");
    const feedback = lab.querySelector(".lab-feedback");
    const diagram = lab.querySelector(".gate-diagram");
    const calculate = (a, b, schedule) => {
      const intermediate = gates[first.value](a, b);
      const final = adder ? gates[second.value](a, b) : gates[second.value](intermediate, schedule);
      return [intermediate, final];
    };
    bindInputs(lab, (a, b, schedule) => {
      const [intermediate, final] = calculate(a, b, schedule);
      diagram.innerHTML = adder
        ? halfAdderSvg(a, b, intermediate, final, first.value, second.value)
        : chainSvg(first.value, second.value, a, b, schedule, intermediate, final);
      result.textContent = adder
        ? `Jumlah ${intermediate} · Simpanan ${final} · Hasil ${final}${intermediate}₂`
        : `Keluaran gerbang sensor ${intermediate} · Penyiram ${final === 1 ? "hidup (1)" : "mati (0)"}`;
      feedback.textContent = "";
    });
    lab.querySelector(".lab-check").addEventListener("click", () => {
      const combinations = adder ? pairs : triples;
      const failure = combinations.find(([a, b, schedule]) => {
        const [intermediate, final] = calculate(a, b, schedule);
        return adder ? final * 2 + intermediate !== a + b : final !== Number((a || b) && schedule);
      });
      if (!failure) {
        feedback.textContent = `Semua ${combinations.length} kombinasi benar.`;
        return;
      }
      const [a, b, schedule] = failure;
      const caseLabel = adder ? `A = ${a}, B = ${b}` : `A = ${a}, B = ${b}, jadwal = ${schedule}`;
      feedback.textContent = `Coba periksa lagi untuk ${caseLabel}. Bandingkan hasil simulator dengan aturan pada tugas.`;
    });
  }

  function quiz(lab) {
    const questions = [
      {
        prompt: "Indikator menyala hanya ketika kabel terpasang dan daya tersedia. Gerbang mana yang sesuai?",
        choices: ["XOR", "OR", "AND"],
        answer: 2,
        explanation: "AND memerlukan kedua masukan bernilai 1.",
      },
      {
        prompt: "Berapa keluaran XOR ketika A = 0 dan B = 1?",
        choices: ["1", "0", "Selalu berubah"],
        answer: 0,
        explanation: "A dan B berbeda, jadi keluaran XOR adalah 1.",
      },
      {
        prompt: "OR menerima 0 dan 0, lalu keluarannya masuk ke NOT. Berapa keluaran akhirnya?",
        choices: ["0", "1", "2"],
        answer: 1,
        explanation: "OR menghasilkan 0. NOT membaliknya menjadi 1.",
      },
      {
        prompt: "Apa hasil 1 + 1 jika dibaca dalam urutan simpanan lalu jumlah?",
        choices: ["01", "11", "10"],
        answer: 2,
        explanation: "Simpanannya 1 dari AND dan bit jumlahnya 0 dari XOR.",
      },
    ];
    lab.innerHTML = `<form>${questions.map(({ prompt, choices }, index) => `
      <fieldset>
        <legend>${index + 1}. ${prompt}</legend>
        ${choices.map((choice, option) => `
          <label class="lab-option"><input type="radio" name="q${index}" value="${option}" required> ${choice}</label>`).join("")}
        <p class="lab-explanation" hidden></p>
      </fieldset>`).join("")}
      <button class="lab-check" type="submit">Periksa jawaban</button>
      <p class="lab-feedback" role="status"></p></form>`;

    const form = lab.querySelector("form");
    const explanations = lab.querySelectorAll(".lab-explanation");
    const feedback = lab.querySelector(".lab-feedback");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const responses = new FormData(form);
      let score = 0;
      questions.forEach(({ answer, explanation }, index) => {
        const correct = Number(responses.get(`q${index}`)) === answer;
        score += Number(correct);
        explanations[index].hidden = false;
        explanations[index].textContent = `${correct ? "Benar." : "Kurang tepat."} ${explanation}`;
      });
      feedback.textContent = `Skor ${score} dari ${questions.length}. Lihat pembahasan di bawah setiap pertanyaan.`;
    });
    form.addEventListener("change", () => {
      explanations.forEach((explanation) => { explanation.hidden = true; });
      feedback.textContent = "";
    });
  }

  function fullAdder(lab) {
    lab.innerHTML = `<div class="gate-diagram">${fullAdderSvg()}</div>`;
  }

  function symbol(lab) {
    lab.innerHTML = symbolCard(lab.dataset.gate);
  }

  function symbols(lab) {
    lab.innerHTML = `<div class="symbol-grid">${Object.keys(gates).map(symbolCard).join("")}</div>`;
  }

  const labs = {
    symbol,
    symbols,
    fullAdder,
    preview,
    switches,
    gate: simulator,
    circuit: (lab) => practice(lab, false),
    adder: (lab) => practice(lab, true),
    halfAdder,
    fourBitAdder,
    quiz,
  };
  document.querySelectorAll("[data-lab]").forEach((lab) => labs[lab.dataset.lab](lab));
})();
