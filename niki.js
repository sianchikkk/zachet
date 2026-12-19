// Личый код предмета надо писать на английском букву

const spisok = [
    { name: "Видеокамера", code: "V-67", category: "Видео", available: true, description: "Снимает видео." },
    { name: "Штатив", code: "V-52", category: "Видео", available: true, description: "Штатив для держания камеры." },
    { name: "Рекордер", code: "A-20", category: "Аудио", available: false, description: "Записывает звук на карту памяти." },
    { name: "Петличка", code: "A-13", category: "Аудио", available: true, description: "Маленький микрофон, крепящийся на одежде." },
    { name: "Направленный микрофон", code: "L-18", category: "Аудио", available: false, description: "Микрофон с направленным фокусом." }
];

const categoryfilterr = document.getElementById("categoryfilterr");
const filtrcheckboxik = document.getElementById("filtrcheckboxik");
const cataloglistik = document.getElementById("cataloglistik");
const bntitems = document.getElementById("bntitems");
const itemOutput = document.getElementById("itemOutput");
const search = document.getElementById("search");
const findBtn = document.getElementById("findBtn");
const searchOutput = document.getElementById("searchOutput");
let total_items = [];
render_spisok();

function render_spisok() {
    cataloglistik.innerHTML = "";
    total_items = spisok.slice();

    if (categoryfilterr.value !== "all") {
        total_items = total_items.filter((x) => {
            return x.category === categoryfilterr.value;
        });
    }

    if (filtrcheckboxik.checked) {
        total_items = total_items.filter((x) => {
            return x.available === true;
        });
    }

    if (total_items.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = "Оборудование не найдено";
        cataloglistik.append(empty);
        return;
    }

    total_items.forEach((x) => {
        const div = document.createElement('div');
        div.className = "row";

        const p1 = document.createElement('p');
        p1.textContent = x.name;

        const p2 = document.createElement('p');
        p2.textContent = x.code;

        const p3 = document.createElement('p');
        p3.textContent = x.category;

        const p4 = document.createElement('p');
        if (x.available == true) {
            p4.textContent = "В наличии";
        } else {
            p4.textContent = "Выдано";
        }

        div.append(p1);
        div.append(p2);
        div.append(p3);
        div.append(p4);
        cataloglistik.append(div);
    });
}

categoryfilterr.addEventListener('change', () => {
    render_spisok();
});

filtrcheckboxik.addEventListener('change', () => {
    render_spisok();
});

bntitems.addEventListener('click', () => {
    if (total_items.length == 0) {
        itemOutput.textContent = "Оборудование не найдено";
    } else {
        const names = total_items.map((x) => {
            return x.name;
        });
        itemOutput.textContent = names.join(", ");
    }
});

findBtn.addEventListener('click', () => {
    searchOutput.innerHTML = '';
    const found = spisok.find((x) => {
        return x.code == search.value;
    });

    if (found) {
        const p1 = document.createElement('p');
        p1.textContent = found.name;
        const p2 = document.createElement('p');
        p2.textContent = found.description;
        searchOutput.append(p1);
        searchOutput.append(p2);
    } else {
        const p1 = document.createElement('p');
        p1.textContent = "Предмет с таким кодом не найден";
        searchOutput.append(p1);
    }
});


// Личый код предмета надо писать на английском букву