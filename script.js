
let billItems = [];
let id = 1;

function addProduct(){

let product = document.getElementById("product");
let qty = document.getElementById("qty").value;

let name = product.value;
let price = product.options[product.selectedIndex].dataset.price;
let gst = product.options[product.selectedIndex].dataset.gst;

if(name=="" || qty==""){
alert("Please select product and quantity");
return;
}

price = Number(price);
qty = Number(qty);
gst = Number(gst);

let amount = price * qty;
let gstAmount = amount * gst / 100;
let total = amount + gstAmount;

let item = {
id:id++,
product:name,
price:price,
qty:qty,
gst:gst,
gstAmount:gstAmount,
total:total
};

billItems.push(item);

displayBill();

}

function displayBill(){

let table = document.getElementById("billTable");
table.innerHTML="";

let grandTotal = 0;

billItems.forEach(item => {

table.innerHTML += `

<tr>
<td>${item.id}</td>
<td>${item.product}</td>
<td>${item.price}</td>
<td>${item.qty}</td>
<td>${item.gst}%</td>
<td>${item.gstAmount.toFixed(2)}</td>
<td>${item.total.toFixed(2)}</td>
</tr>

`;

grandTotal += item.total;

});

document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);

}

function saveBill(){

let customer = document.getElementById("customer").value;

if(customer==""){
alert("Enter customer name");
return;
}

let billData = {
customer:customer,
items:billItems,
date:new Date().toLocaleDateString()
};

let allBills = JSON.parse(localStorage.getItem("gstBills")) || [];

allBills.push(billData);

localStorage.setItem("gstBills",JSON.stringify(allBills));

alert("Bill Saved Successfully");

billItems=[];
displayBill();

}