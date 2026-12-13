# JANA BMI — BMI Calculator

**Assignment 1: Server-Side Programming Fundamentals with Node.js**  
**Student:** Damir Argumbaev  
**Group:** SE-2509

## Objective

Create a simple web service that receives weight and height from an HTML form, calculates Body Mass Index on a Node.js server, and displays a color-coded result.

## 1. Project initialization

The project uses Node.js, npm and Express. A `package.json` file defines Express as the only dependency. To install the dependency and start the server, open a terminal in the project folder:

```bash
npm install
npm start
```

Open **http://localhost:3000** in a browser. To stop the server, press `Ctrl+C`.

![Project configuration](screenshots/00-project-files.png)

> Before submission: verify the student name and group, run the commands on your own computer, and add your own screenshot of the successful npm installation and server startup here. The development environment could not access the npm registry, so the installation was not completed there.

## 2. Express server and middleware

`server.js` imports Express, creates the application, enables `express.urlencoded({ extended: true })` to read form submissions, and uses `express.static('public')` to serve the CSS file. The server listens on port 3000.

![Server setup](screenshots/05-server-setup.png)

## 3. GET route and HTML form

`GET /` returns an HTML page with weight in kilograms and height in meters. The form uses `method="POST"` and `action="/calculate-bmi"`.

![Calculator form](screenshots/01-form.png)

## 4. POST route and BMI calculation

`POST /calculate-bmi` reads the values from `req.body`, converts them into numbers, validates the input and calculates BMI using:

```text
BMI = weight / (height * height)
```

The application uses `if`, `else if` and `else` statements to determine the category. The result is displayed with two decimal places.

| Category | BMI |
| --- | --- |
| Underweight | Below 18.5 |
| Normal weight | 18.5 to below 25 |
| Overweight | 25 to below 30 |
| Obese | 30 or above |

The assignment leaves small gaps around 24.9 and 29.9. This implementation uses continuous thresholds of 25 and 30, so every positive BMI belongs to one category.

![Route code](screenshots/06-routes.png)

Example: 70 kg and 1.75 m produces BMI 22.86 (Normal weight).

![BMI result](screenshots/02-result.png)

## 5. Input validation

The HTML inputs require numbers. Server-side validation checks that both fields are present, finite and greater than zero. Invalid input returns HTTP status 400 and a message on the page.

![Invalid input result](screenshots/03-validation.png)

## 6. User interface

The interface uses HTML and CSS only. The orange, black and white palette is inspired by Jana Men promotional materials. The header displays the Jana Men emblem from the trademark catalog, with a local SVG recreation as an offline fallback. The project is an independent student exercise, not an official Jana Men product. The four BMI categories have different colors, and a CSS media query makes the layout responsive.

![CSS code](screenshots/07-css.png)

![Mobile layout](screenshots/04-mobile.png)

## 7. Testing

The JavaScript syntax and route handlers were checked using a local test adapter. All 14 handler checks passed, including the four categories, boundary values, missing values, non-numeric input and zero/negative measurements. The interface screenshots were rendered in Chromium using the HTML returned by those handlers. The four interface screenshots show the updated header with its offline logo fallback; the code screenshots illustrate the initial implementation before the logo update. They are not screenshots of an actual Express server session. Full Express integration still needs to be verified after `npm install` on the student's computer.

## Project structure

```text
jana-bmi/
  server.js
  package.json
  public/
    style.css
    jana-men.svg
  screenshots/
  README.md
  .gitignore
```

## Conclusion

This project demonstrates the request-response cycle, HTTP GET and POST routes, middleware, form processing, server-side validation and basic responsive styling. It does not use a database, additional frontend libraries or client-side JavaScript.

## References

- Assignment 1_2026 — BMI Calculator with Routing in Node.js.
- Introduction to Backend Web Development — course lecture, especially slides 24–29 (request-response cycle and HTTP methods).
- Visual inspiration: https://kz.kursiv.media/2025-08-08/ozmn-kazahstanskij-trener-pomogaet-podopechnym-sbrasyvat-po-135-kg/

- Logo reference: https://openpatent.kz/trademark/94639-ja-a-men (original emblem: https://openpatent.kz/assets/marks/392322.png). The original image could not be downloaded in the development environment; the local SVG is a visual recreation, not the original asset.
