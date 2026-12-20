function page(result = '') {
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>JANA BMI | BMI Calculator</title><link rel="stylesheet" href="/style.css"></head><body><header><a class="logo" href="/" aria-label="Jana Men — BMI Calculator home"></a><span class="header-text">HEALTH & FITNESS / STUDENT PROJECT</span></header><main><section class="hero"><div class="intro"><p class="eyebrow">01 / KNOW YOUR NUMBERS</p><h1>START WITH<br><em>YOU.</em></h1><p class="description">Calculate your Body Mass Index using your weight and height. A simple first step toward understanding your health.</p><div class="formula"><span>THE FORMULA</span><strong>BMI = kg / m²</strong></div></div><div class="calculator"><p class="eyebrow">02 / BMI CALCULATOR</p><h2>Check your BMI</h2><p class="muted">Enter your measurements below.</p><form action="/calculate-bmi" method="POST"><label for="weight">Weight <span>(kg)</span></label><input type="number" id="weight" name="weight" placeholder="e.g. 70" min="0" step="any" required><label for="height">Height <span>(m)</span></label><input type="number" id="height" name="height" placeholder="e.g. 1.75" min="0" step="any" required><button type="submit">CALCULATE BMI <span aria-hidden="true">↗</span></button></form><div aria-live="polite">${result || '<p class="empty">Your result will appear here.</p>'}</div></div></section><section class="reference" aria-label="Adult BMI categories"><h2>BMI categories</h2><div class="ranges"><div class="range underweight"><span>Underweight</span><strong>Below 18.5</strong></div><div class="range normal"><span>Normal weight</span><strong>18.5 – &lt;25</strong></div><div class="range overweight"><span>Overweight</span><strong>25 – &lt;30</strong></div><div class="range obese"><span>Obese</span><strong>30 and above</strong></div></div><p class="note">Adult BMI is a screening measure, not a medical diagnosis. It is not interpreted the same way for children and teens.</p></section></main><footer><span>JANA BMI / Educational project</span><span>NODE.JS + EXPRESS</span></footer></body></html>`;
}

function showPage(req, res) { res.send(page()); }
function calculate(req, res) {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    if (typeof req.body.weight !== 'string' || typeof req.body.height !== 'string' || !Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) return res.status(400).send(page('<div class="result error">Please enter a positive weight and height.</div>'));
    const bmi = weight / (height * height);
    const categories = [[18.5, 'Underweight', 'underweight'], [25, 'Normal weight', 'normal'], [30, 'Overweight', 'overweight']];
    const match = categories.find(([limit]) => bmi < limit) || [Infinity, 'Obese', 'obese'];
    res.send(page(`<div class="result ${match[2]}"><span>YOUR BMI</span><strong>${bmi.toFixed(2)}</strong><b>${match[1]}</b></div>`));
}

module.exports = { showPage, calculate };
