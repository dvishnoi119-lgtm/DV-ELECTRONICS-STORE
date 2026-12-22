const ORDER_PHONE = "919252182535";
const UPI_ID = "dvishnoi4@ybl";
const STORE_NAME = "DV ELECTRONICS STORE";
// Sample catalogue: replace names, prices and images with confirmed inventory before accepting orders.
const catalogue = [
  {id:1,name:"Android Smartphone",category:"Mobiles",price:12999,icon:"📱",desc:"Sample listing — confirm model and stock."},
  {id:2,name:"Wireless Earbuds",category:"Audio",price:1499,icon:"🎧",desc:"Sample listing — confirm model and stock."},
  {id:3,name:"Smart Watch",category:"Wearables",price:1999,icon:"⌚",desc:"Sample listing — confirm model and stock."},
  {id:4,name:"LED Smart TV",category:"TV & Appliances",price:18999,icon:"📺",desc:"Sample listing — confirm model and stock."},
  {id:5,name:"Laptop Computer",category:"Computers",price:42999,icon:"💻",desc:"Sample listing — confirm model and stock."},
  {id:6,name:"Bluetooth Speaker",category:"Audio",price:2299,icon:"🔊",desc:"Sample listing — confirm model and stock."},
  {id:7,name:"Power Bank",category:"Accessories",price:999,icon:"🔋",desc:"Sample listing — confirm model and stock."},
  {id:8,name:"Home Appliance",category:"TV & Appliances",price:5499,icon:"🏠",desc:"Sample listing — confirm model and stock."}
];
let cart = [];
let selected = "All";
const categories = ["All","Mobiles","Computers","TV & Appliances","Audio","Wearables","Accessories"];
const money = n => "₹" + n.toLocaleString("en-IN");
const $ = id => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
function renderCategories(){
  $("categories").innerHTML = categories.map(c=>`<button class="category ${selected===c?'active':''}" data-cat="${c}"><span>${({All:"🛍️",Mobiles:"📱",Computers:"💻","TV & Appliances":"📺",Audio:"🎧",Wearables:"⌚",Accessories:"🔌"})[c]}</span>${c}</button>`).join("");
  document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{selected=b.dataset.cat;renderCategories();renderProducts();});
}
function renderProducts(){
  const term=$("search").value.toLowerCase();
  const list=catalogue.filter(p=>(selected==="All"||p.category===selected)&&(p.name+" "+p.category).toLowerCase().includes(term));
  $("products").innerHTML=list.length?list.map(p=>`<article class="product"><div class="product-visual">${p.icon}</div><div class="product-info"><span class="tag">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div><button class="add-btn" data-add="${p.id}">＋ Add to cart</button></div></article>`).join(""):'<p class="empty">No products found.</p>';
  document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addToCart(Number(b.dataset.add)));
}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();openCart();}
function renderCart(){
  $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.qty*catalogue.find(p=>p.id===x.id).price,0));
  $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=catalogue.find(y=>y.id===x.id);return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} each</small></div><div class="qty"><button data-minus="${p.id}">−</button> ${x.qty} <button data-plus="${p.id}">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty.</p>';
  document.querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.minus),-1));
  document.querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.plus),1));
}
function changeQty(id,n){const x=cart.find(y=>y.id===id);if(x){x.qty+=n;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);}renderCart();}
function openCart(){$("cartPanel").classList.add("open");$("shade").classList.add("show");$("cartPanel").setAttribute("aria-hidden","false");}
function closeCart(){$("cartPanel").classList.remove("open");$("shade").classList.remove("show");$("cartPanel").setAttribute("aria-hidden","true");}
$("cartFab").onclick=openCart;$("closeCart").onclick=closeCart;$("shade").onclick=closeCart;
$("search").addEventListener("input",renderProducts);
$("whatsappCheckout").onclick=()=>{
  if(!cart.length){alert("Your cart is empty.");return;}
  const lines=cart.map(x=>{const p=catalogue.find(y=>y.id===x.id);return `${p.name} x ${x.qty} — ${money(p.price*x.qty)}`;});
  const total=cart.reduce((s,x)=>s+x.qty*catalogue.find(p=>p.id===x.id).price,0);
  const msg=`Hello ${STORE_NAME}, I want to enquire about this order:\n${lines.join("\n")}\nEstimated total: ${money(total)}\nPlease confirm stock, final price, delivery and whether COD is available.`;
  window.open(`https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
};
$("upiPay").href=`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(STORE_NAME)}&cu=INR`;
$("copyUpi").onclick=async()=>{try{await navigator.clipboard.writeText(UPI_ID);alert("UPI ID copied.");}catch(e){alert("UPI ID: "+UPI_ID);}};
renderCategories();renderProducts();renderCart();
