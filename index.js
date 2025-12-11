async function getData(){
    try{
let res=await fetch("https://fakestoreapi.com/products")
if(!res.ok){
    throw new Error("API not getting");
}
let data=await res.json();
// console.log(data);
fetchData(data)
    }
    catch(error){
        console.error(error.message);
    }
}
function fetchData(data){
    let container=document.getElementById("main");
    data.forEach(obj=>{
        let child=document.createElement("div");
        child.classList.add("product-box");
        child.innerHTML=`
        <p class="product-title"> ${obj.title}</p>
        <h3 class="highlight">ID: ${obj.id}</h3>
        <h4 class="highlight">Price: ${obj.price}</h4>
        <h4 class="highlight">Category: ${obj.category}</h4>
        <img src='${obj.image}'>
        `
        container.appendChild(child);
    })
}
getData()