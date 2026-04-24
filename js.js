const student = {
    firstName: "Олександр",
    lastName: "Шевченко",
    age: 20,
    grades: [92, 85, 78, 95, 88],

    getAverage: function () {
        const sum = this.grades.reduce((acc, g) => acc + g, 0);
        return (sum / this.grades.length).toFixed(2);
    }
};

(function renderStudent() {
    const container = document.getElementById("student-info");
    container.innerHTML = `
        <div class="info-block">
            <span><span class="label">Ім'я:</span> ${student.firstName}</span>
            <span><span class="label">Прізвище:</span> ${student.lastName}</span>
            <span><span class="label">Вік:</span> ${student.age}</span>
            <span><span class="label">Оцінки:</span> ${student.grades.join(", ")}</span>
        </div>`;
})();

(function renderAverage() {
    const container = document.getElementById("student-average");
    container.innerHTML = `
        <p>Середній бал студента <strong>${student.firstName} ${student.lastName}</strong>:</p>
        <p class="average">${student.getAverage()}</p>`;
})();


const books = [
    { title: "Кобзар", author: "Тарас Шевченко", year: 1840 },
    { title: "Тіні забутих предків", author: "Михайло Коцюбинський", year: 1911 },
    { title: "Місто", author: "Валер'ян Підмогильний", year: 1928 },
    { title: "Солодка Даруся", author: "Марія Матіос", year: 2004 },
    { title: "Ворошиловград", author: "Сергій Жадан", year: 2010 },
    { title: "Інтернат", author: "Сергій Жадан", year: 2017 },
    { title: "І все-таки вона обертається", author: "Артем Чех", year: 2021 }
];

(function renderBooks() {
    const container = document.getElementById("books-list");
    let html = `
        <table>
            <thead>
                <tr><th>№</th><th>Назва</th><th>Автор</th><th>Рік</th></tr>
            </thead>
            <tbody>`;
    books.forEach((book, i) => {
        html += `<tr>
                    <td>${i + 1}</td>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.year}</td>
                 </tr>`;
    });
    html += `</tbody></table>`;
    container.innerHTML = html;
})();

(function renderOldestBook() {
    const oldest = books.reduce((min, book) => book.year < min.year ? book : min, books[0]);
    const container = document.getElementById("oldest-book");
    container.innerHTML = `
        <div class="highlight">
            <p class="hl-title">${oldest.title}</p>
            <p><span class="label">Автор:</span> ${oldest.author}</p>
            <p><span class="label">Рік видання:</span> ${oldest.year}</p>
        </div>`;
})();

(function renderFilteredBooks() {
    const filtered = books.filter(book => book.year > 2010);
    const container = document.getElementById("filtered-books");
    let html = `
        <table>
            <thead>
                <tr><th>Назва</th><th>Автор</th><th>Рік</th></tr>
            </thead>
            <tbody>`;
    filtered.forEach(book => {
        html += `<tr>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.year}</td>
                 </tr>`;
    });
    html += `</tbody></table>`;
    container.innerHTML = html;
})();


(function renderDoubled() {
    const numbers = [3, 7, 12, 5, 21, 8];
    const doubled = numbers.map(n => n * 2);

    const container = document.getElementById("doubled-numbers");

    const origHTML = numbers.map(n => `<span class="num original">${n}</span>`).join("");
    const dblHTML = doubled.map(n => `<span class="num doubled">${n}</span>`).join("");

    container.innerHTML = `
        <p style="margin-bottom:.4rem;color:#8b8fa3;">Оригінальний масив:</p>
        <div class="numbers-row">${origHTML}</div>
        <div class="arrow" style="margin:.6rem 0;">→ map(n =&gt; n * 2)</div>
        <p style="margin-bottom:.4rem;color:#6c9cff;">Подвоєний масив:</p>
        <div class="numbers-row">${dblHTML}</div>`;
})();

(function renderProperties() {
    const container = document.getElementById("object-properties");
    let html = '<ul class="prop-list">';

    for (const key in student) {
        if (typeof student[key] === "function") continue;

        const value = Array.isArray(student[key])
            ? student[key].join(", ")
            : student[key];

        html += `<li><strong>${key}:</strong> ${value}</li>`;
    }

    html += "</ul>";
    container.innerHTML = html;
})();
