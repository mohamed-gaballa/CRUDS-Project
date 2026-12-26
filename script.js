
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let Category = document.getElementById('Category');
let title = document.getElementById('title');
let submit = document.getElementById('submit');
let search = document.getElementById('search');
let z = document.getElementById('z');

let soon = submit;
let tmp;

function gettotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
    }
    else {
        total.innerHTML = '';
    }
}

// Local Storage

let dataprodact;

if (localStorage.prodact != null) {
    dataprodact = JSON.parse(localStorage.prodact);
}
else {
    dataprodact = [];
}

// Create Product

submit.onclick = function () {

    let newprodact = {
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        title: title.value,
        count: count.value,
        Category: Category.value,
        total: total.innerHTML,
    };

    if (
        title.value != '' &&
        price.value != '' &&
        Category.value != '' &&
        taxes.value != '' &&
        ads.value != '' &&
        count.value != '' &&
        newprodact.count <= 10
    ) {

        if (soon === submit) {
            dataprodact.push(newprodact);
        }
        else {
            dataprodact[tmp] = newprodact;

            soon = submit;
            submit.innerHTML = 'Create Product';
            z.style.display = 'block';
        }

    }
    else {
        return;
    }

    localStorage.setItem('prodact', JSON.stringify(dataprodact));

    clear();
    Read();
};

// Clear Inputs

function clear() {
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    title.value = '';
    count.value = '';
    Category.value = '';
    total.innerHTML = '';
}

// Read Products

function Read() {

    let table = '';

    for (let i = 0; i < dataprodact.length; i++) {

        table += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataprodact[i].title}</td>
            <td>${dataprodact[i].price}</td>
            <td>${dataprodact[i].taxes}</td>
            <td>${dataprodact[i].ads}</td>
            <td>${dataprodact[i].discount}</td>
            <td>${dataprodact[i].count}</td>
            <td>${dataprodact[i].total}</td>
            <td>${dataprodact[i].Category}</td>
            <td onclick="update(${i})">Update</td>
            <td onclick="del(${i})">Delete</td>
        </tr>
        `;
    }

    document.getElementById('body').innerHTML = table;

    let all = document.getElementById('all');

    if (dataprodact.length === 0) {
        all.style.display = 'none';
    }
    else {
        all.style.display = '';
    }
}

Read();

// Delete Product

function del(i) {

    dataprodact.splice(i, 1);

    localStorage.setItem('prodact', JSON.stringify(dataprodact));

    Read();

    if (search.value != '') {
        searchtitle();
    }
}

// Delete All Products

function deletallprodact() {

    localStorage.removeItem('prodact');

    dataprodact.splice(0);

    Read();
}

// Update Product

function update(i) {

    title.value = dataprodact[i].title;
    price.value = dataprodact[i].price;
    taxes.value = dataprodact[i].taxes;
    ads.value = dataprodact[i].ads;
    discount.value = dataprodact[i].discount;
    Category.value = dataprodact[i].Category;

    count.value = dataprodact[i].count;

    gettotal();

    z.style.display = 'none';

    submit.innerHTML = 'Update Product';

    soon = 'update';

    tmp = i;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Search By Title

function searchtitle() {

    let table = '';

    for (let i = 0; i < dataprodact.length; i++) {

        if (
            dataprodact[i].title
                .toLowerCase()
                .includes(search.value.toLowerCase())
        ) {

            table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${dataprodact[i].title}</td>
                    <td>${dataprodact[i].price}</td>
                    <td>${dataprodact[i].taxes}</td>
                    <td>${dataprodact[i].ads}</td>
                    <td>${dataprodact[i].discount}</td>
                    <td>${dataprodact[i].count}</td>
                    <td>${dataprodact[i].total}</td>
                    <td>${dataprodact[i].Category}</td>
                    <td onclick="update(${i})">Update</td>
                    <td onclick="del(${i})">Delete</td>
                </tr>
            `;
        }
    }

    document.getElementById('body').innerHTML = table;
}

// Automatic Search While Typing

search.oninput = function () {
    searchtitle();
};
