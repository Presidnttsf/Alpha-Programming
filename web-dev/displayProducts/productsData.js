const BASE_URL = 'https://dummyjson.com/products';

async function getData(url){
    let response = await fetch(url);
    let data = await response.json();
    return data;
}

let data = await getData(BASE_URL);
let dataArr = data.products;

let container = document.getElementById("products");

dataArr.map((item)=>{

container.innerHTML += `
<div style="border: 1px solid black; width: 350px; margin: 5px">
<h2>Name: ${item.title}</h2>
<img src=${item.thumbnail} width="200px" height="200px" border="1px solid black"/>
<p>${item.price}$</P>   
<p>${item.stock} left</P>
<button>Add</button>
</div>
` 


    // console.log("ID: ", item.id)
    // console.log("Ttile: ", item.title)
    // console.log("price: ",item.price)
    // console.log("Image: ",item.thumbnail)
}) 
