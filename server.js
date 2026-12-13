const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));


function page(result = '') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JANA BMI | BMI Calculator</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <header>
        <a class="logo" href="/" aria-label="Jana Men — BMI Calculator home"></a>
        <span class="header-text">HEALTH & FITNESS / STUDENT PROJECT</span>
    </header>
    <main>
        <section class="hero">
            <div class="intro">
                <p class="eyebrow">01 / KNOW YOUR NUMBERS</p>
                <h1>START WITH<br><em>YOU.</em></h1>
                <p class="description">Calculate your Body Mass Index using your weight and height. A simple first step toward understanding your health.</p>
                <div class="formula"><span>THE FORMULA</span><strong>BMI = kg / m²</strong></div>
            </div>
            <div class="calculator">
                <p class="eyebrow">02 / BMI CALCULATOR</p>
                <h2>Check your BMI</h2>
                <p class="muted">Enter your measurements below.</p>
                <form action="/calculate-bmi" method="POST">
                    <label for="weight">Weight <span>(kg)</span></label>
                    <input type="number" id="weight" name="weight" placeholder="e.g. 70" min="0" step="any" required>
                    <label for="height">Height <span>(m)</span></label>
                    <input type="number" id="height" name="height" placeholder="e.g. 1.75" min="0" step="any" required>
                    <button type="submit">CALCULATE BMI <span aria-hidden="true">↗</span></button>
                </form>
                <div aria-live="polite">${result || '<p class="empty">Your result will appear here.</p>'}</div>
            </div>
        </section>
        <section class="reference" aria-label="Adult BMI categories">
            <h2>BMI categories</h2>
            <div class="ranges">
                <div class="range underweight"><span>Underweight</span><strong>Below 18.5</strong></div>
                <div class="range normal"><span>Normal weight</span><strong>18.5 – &lt;25</strong></div>
                <div class="range overweight"><span>Overweight</span><strong>25 – &lt;30</strong></div>
                <div class="range obese"><span>Obese</span><strong>30 and above</strong></div>
            </div>
            <p class="note">Adult BMI is a screening measure, not a medical diagnosis. It is not interpreted the same way for children and teens.</p>
        </section>
    </main>
    <footer><span>JANA BMI / Educational project</span><span>NODE.JS + EXPRESS</span></footer>
</body>
</html>`;
}


app.get('/', (req, res) => {
    res.send(page());
});


app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (typeof req.body.weight !== 'string' || typeof req.body.height !== 'string' ||
        !Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(page('<div class="result error">Please enter a positive weight and height.</div>'));
    }

    const bmi = weight / (height * height);
    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).send(page('<div class="result error">Please enter valid measurements.</div>'));
    }

    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'overweight';
    } else {
        category = 'Obese';
        color = 'obese';
    }

    const result = `<div class="result ${color}"><span>YOUR BMI</span><strong>${bmi.toFixed(2)}</strong><b>${category}</b></div>`;
    res.send(page(result));
});

app.listen(PORT, () => {
    console.log('Server running at http://localhost:3000');
});
