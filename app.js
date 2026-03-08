const form = document.getElementById("bmr-form");
const result = document.getElementById("result");
const bmrValue = document.getElementById("bmrValue");
const formulaName = document.getElementById("formulaName");
const leanMassLine = document.getElementById("leanMassLine");

function mifflinStJeor({ sex, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return sex === "male" ? base + 5 : base - 161;
}

function pavlidou2023({ sex, weight, height, age }) {
  const hInMeters = height / 100;
  if (sex === "male") {
    return 9.65 * weight + 573 * hInMeters - 5.08 * age + 260;
  }
  return 7.38 * weight + 607 * hInMeters - 2.31 * age + 43;
}

function cunningham({ weight, bodyFat }) {
  const leanMass = weight * (1 - bodyFat / 100);
  const bmr = 500 + 22 * leanMass;
  return { bmr, leanMass };
}

function parseNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const sex = document.getElementById("sex").value;
  const age = parseNumber(document.getElementById("age").value);
  const height = parseNumber(document.getElementById("height").value);
  const weight = parseNumber(document.getElementById("weight").value);
  const bodyFatRaw = document.getElementById("bodyFat").value.trim();
  const formula = document.getElementById("formula").value;

  if (![age, height, weight].every(Number.isFinite)) {
    alert("请完整填写年龄、身高、体重。");
    return;
  }

  if (age < 18 || age > 100) {
    alert("此版本仅支持 18-100 岁成年人。");
    return;
  }

  let selectedFormula = formula;
  let bmr = 0;
  let leanMass = null;

  if (formula === "auto") {
    selectedFormula = bodyFatRaw ? "cunningham" : "mifflin";
  }

  if (selectedFormula === "cunningham") {
    const bodyFat = parseNumber(bodyFatRaw);
    if (!Number.isFinite(bodyFat)) {
      alert("使用 Cunningham 公式时，请填写体脂率。");
      return;
    }
    if (bodyFat < 3 || bodyFat > 60) {
      alert("体脂率请填写在 3% 到 60% 范围内。");
      return;
    }

    const calc = cunningham({ weight, bodyFat });
    bmr = calc.bmr;
    leanMass = calc.leanMass;
  } else if (selectedFormula === "pavlidou2023") {
    bmr = pavlidou2023({ sex, weight, height, age });
  } else {
    bmr = mifflinStJeor({ sex, weight, height, age });
  }

  bmrValue.textContent = Math.round(bmr).toLocaleString("zh-CN");
  formulaName.textContent = selectedFormula === "cunningham"
    ? "Cunningham（1980）"
    : selectedFormula === "pavlidou2023"
      ? "Pavlidou（2023）"
      : "Mifflin-St Jeor（1990）";

  if (leanMass !== null) {
    leanMassLine.textContent = `估算去脂体重（FFM）：${leanMass.toFixed(1)} kg`;
  } else {
    leanMassLine.textContent = "";
  }

  result.classList.remove("hidden");
});
