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
      <p class="lab-result" role="status"></p>
      <table><caption>Tabel kebenaran</caption><thead></thead><tbody></tbody></table>`;
    const select = lab.querySelector("select");
    const result = lab.querySelector("[role=status]");
    const head = lab.querySelector("thead");
    const body = lab.querySelector("tbody");
    bindInputs(lab, (a, b) => {
      const name = select.value;
      const unary = name === "NOT";
      lab.querySelector('[data-input="b"]').parentElement.hidden = unary;
      const expression = unary ? `NOT ${a}` : `${a} ${name} ${b}`;
      result.textContent = `${expression} = ${gates[name](a, b)}`;
      head.innerHTML = `<tr><th scope="col">A</th>${unary ? "" : '<th scope="col">B</th>'}<th scope="col">Y</th><th scope="col">Pilihan</th></tr>`;
      const rows = unary ? [[0], [1]] : pairs;
      body.innerHTML = rows.map(([left, right]) => {
        const active = left === a && (unary || right === b);
        return `<tr class="${active ? "active" : ""}"><td>${left}</td>${unary ? "" : `<td>${right}</td>`}<td>${gates[name](left, right)}</td><td>${active ? "Aktif" : ""}</td></tr>`;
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
      <div class="adder-branches">
        <div class="adder-branch">
          <span class="adder-source">A, B</span><span class="adder-gate">XOR</span>
          <span class="adder-output">Jumlah <span class="lab-signal" data-sum></span></span>
        </div>
        <div class="adder-branch">
          <span class="adder-source">A, B</span><span class="adder-gate">AND</span>
          <span class="adder-output">Simpanan <span class="lab-signal" data-carry></span></span>
        </div>
      </div>
      <p class="lab-result" role="status"></p>`;

    const sum = lab.querySelector("[data-sum]");
    const carry = lab.querySelector("[data-carry]");
    const status = lab.querySelector(".lab-result");
    bindInputs(lab, (a, b) => {
      const total = gates.XOR(a, b);
      const saved = gates.AND(a, b);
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
      <p class="lab-result" role="status"></p>
      <button class="lab-check" type="button">Periksa ${adder ? "penjumlah" : "rangkaian"}</button>
      <p class="lab-feedback" role="status"></p>`;

    const [first, second] = lab.querySelectorAll("select");
    const result = lab.querySelector(".lab-result");
    const feedback = lab.querySelector(".lab-feedback");
    const calculate = (a, b, schedule) => {
      const intermediate = gates[first.value](a, b);
      const final = adder ? gates[second.value](a, b) : gates[second.value](intermediate, schedule);
      return [intermediate, final];
    };
    bindInputs(lab, (a, b, schedule) => {
      const [intermediate, final] = calculate(a, b, schedule);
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

  const labs = {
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
