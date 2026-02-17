// //start with first class and Dom 8-10-2025


// let h1 = document.querySelector("h1");
// h1.innerHTML = "<i> Husain </i>"  //html badalta hai 
// h1.innerText = "Hussain Bahi"        //text badalta hai
// h1.textContent = "Kiya baat hai bahi maza agaya"//text badalta hai
// console.dir(h1);



//    ----------------practice-3 img----------------------- 
// Attribute manipulations: setAttribute, getAttribute, removeAttribute
// //setAttribute
// var a = document.querySelector("a")
// a.setAttribute("href", "https://www.google.com")

//getAttribute
// var a = document.querySelector("a")
// console.log(a.getAttribute("href"));

//removeAttribute
// var a = document.querySelector("a")
// console.log(a.removeAttribute("href"));

// let img = document.querySelector("img")
// img.setAttribute("src",
//     "https://images.pexels.com/photos/33916912/pexels-photo-33916912.jpeg"
// )



// //    ----------------practice-4----------------------- 
// //create element 
// //append/ prepend kero jaha bahi element chahiye waha
// //baat me / pehle
// var h1 = document.createElement("h1");
// h1.innerHTML = "hafiz muhammd hussain raza lodhi";
// document.querySelector("body").prepend(h1)
// console.log(h1);



//removeElement
// var h1 = document.querySelector("h1");
// h1.remove()

// //style updates vis. style and classlist (add, remove, toggle)
// //add,
// var h1 = document.querySelector("h1");
// h1.style.color = "red"
// h1.style.backgroundColor = "green"
// console.dir(h1);

// var h1 = document.querySelector("h1");
// h1.classList.add("hussain");


// //remove,
// var h1 = document.querySelector("h1");
// h1.classList.remove("hussain");


//toggle jo bhi hai is ka ulta kerdo
// var h1 = document.querySelector("h1");
// h1.classList.toggle("hussain");



//  // 1:25:30  Task 1
// //creatale a new list item <li> New Task </li>
// //and add it to the end of a <ul>.

// let ul = document.querySelector("ul");
// let li = document.createElement("li");

// li.textContent = "new task"
// ul.appendChild(li)


// // 1:26:50     Task 2
// //creatale a new image element with a placeholder
// // source and add it at the top of a div.

// let img = document.createElement("img");
// img.setAttribute("src",
//     "https://images.pexels.com/photos/33916912/pexels-photo-33916912.jpeg")

// img.classList.add("placholder")
// document.querySelector("div").prepend(img)



// 1:29:35     Task 3
//select the first item in a list and delete it from the DOM.

// let ul = document.querySelector("ul");
// let li = document.querySelector("li");

// ul.removeChild(li)


// 1:30:50     Task 4
// let h1 = document.querySelector('h1')
// h1.style.backgroundColor = "red"



// 1:31:39     Task 5
//Add a highlight class to every even item in a list.

// let li = document.querySelectorAll("ul li:nth-child(2n)");
// li.forEach((item)=>{
// item.classList.add("highlight")
// })



// 1:35:00     Task 6
//Set the font sie of all <p> elements to 18px using .style

// let p = document.querySelectorAll("p");
// p.forEach((element) => {
//     element.style.fontSize = "18px"
// });

//  ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//🔶 2.Events and Event Handing

// //  addEventListener practice-1 
// let h1 = document.querySelector("h1")
// h1.addEventListener("click", function () {
//     h1.style.color = "red"
// })

// let p = document.querySelector("p")
// p.addEventListener("dblclick", function () {
//     p.style.color = "green"
// })

// // removeEventListener practice-2

// let h1 = document.querySelector("h1")
// function click() {
//     h1.style.color = "red"
// }
// h1.addEventListener("click",click )
// h1.removeEventListener("click",click )

// // inputchange, part-3
// let inp = document.querySelector("input");

// inp.addEventListener("input", (dets) => {
//     if (dets.data !== null) {

//         console.log(dets);

//     }

// })

//🔶 practice project-1
//change even tab chalta hai jab aapke koi 
//select ya tect area mein koi change hoojaye

// let selectedItem = document.querySelector("select")
// let divice = document.querySelector("#idSelected")

// selectedItem.addEventListener("change", (item)=>{
//     // console.log(item.target.value);
//     divice.textContent =  `${item.target.value}  select device`
// })


//🔶  practice project-2

// let h1 = document.querySelector("h1")

// window.addEventListener("keydown", (item)=>{
//     h1.textContent = item.key
//     if (item.key === " ") {
//         h1.textContent = "SPC"
//     }
//     if (item.key === "Meta") {
//         h1.textContent = "WIDOW"
//     }

// })


// 🔶practice project-3
// let btn = document.querySelector("#btn");
// let fileInp = document.querySelector("#fileInp");
// let sel = document.querySelector("#Selected");

// btn.addEventListener("click", () => {
//     fileInp.click()
// });

// fileInp.addEventListener("change", (item) => {
//     sel.textContent = `Select File: ${item.target.files[0].name} `
// });




// let google = document.querySelector("#linkGoogle")
// let fce = document.querySelector("#linkFce")

// // 👉 Google link click par Facebook open ho
// google.addEventListener('click', (e)=>{
//     e.preventDefault();
//     window.open(fce.href, "_blank")
// })

// // 👉 Facebook link click par Google open ho
// fce.addEventListener('click', (e)=>{
//     e.preventDefault();
//     window.open(google.href, "_blank")
// })



// 🔶 practice-project-4 
// console.log(
//     inputs[0].value,
//     inputs[1].value,
//     inputs[2].value,
//     inputs[3].value,
//     inputs[4].value,
// );

// let form = document.querySelector("form")
// let inputs = document.querySelectorAll("input")
// let main = document.querySelector("#main")

// form.addEventListener("submit", (item) => {
//     item.preventDefault()


//     let card = document.createElement("div")
//     card.classList.add("card");

//     let profile = document.createElement("div")
//     profile.classList.add("profile");

//     card.appendChild(profile)

//     let img = document.createElement("img")
//     img.setAttribute("src", inputs[0].value)

//     let h5 = document.createElement("h5")
//     h5.textContent = inputs[1].value
//     let h3 = document.createElement("h3")
//     h3.textContent = inputs[2].value
//     let p = document.createElement("p")
//     p.textContent = inputs[3].value

//     profile.appendChild(img)

//     card.appendChild(h5)
//     card.appendChild(h3)
//     card.appendChild(p)

//     main.appendChild(card)

//     inputs.forEach((inp) => {
//         if (inp.type !== "submit") {
//             inp.value = ""
//         }
//     })
// })


//  🔶 practice-project-5  mouseover, mouseout, mouseremove

// let mouse = document.querySelector("#mouse")
// let mouses = document.querySelector("#mouses")
// let mousess = document.querySelector("#mousess")

// mouse.addEventListener("mouseover", (item)=>{
//     item.target.style.backgroundColor = "blue"
// })

// mouse.addEventListener("mouseout", (item)=>{
//     item.target.style.backgroundColor = "red"
// })  
// mouses.addEventListener("mouseover", (item)=>{
//     item.target.style.backgroundColor = "chartreuse"
// })

// mouses.addEventListener("mouseout", (item)=>{
//     item.target.style.backgroundColor = "blue"
// })  
// mousess.addEventListener("mouseover", (item)=>{
//     item.target.style.backgroundColor = "blue"
// })

// mousess.addEventListener("mouseout", (item)=>{
//     item.target.style.backgroundColor = "chartreuse"
// })  

//  🔶 practice-project-5  mouseover, mouseout, mouseremove
// let child = document.querySelector("#child")

// window.addEventListener("mousemove", (item) => {
// child.style.top = item.clientY + "px";
// child.style.left = item.clientX + "px";

// })

// 🔶 practice-project-6 Event target, type, preventdefault
// let abcd = document.querySelector("#abcd")

// abcd.addEventListener("click", (item) => {
//     console.dir(item);
// })
// item: event object click: type #abcd: target preventdefault: page relaod nhi kerta hai


// 🔶 practice-project-7  bubbling and capturing

// let ul = document.querySelector("ul");

// ul.addEventListener("click", (event) => {
//   // Sirf LI par kaam kare
//   if (event.target.tagName === "LI") {
//     event.target.classList.toggle("done");

//   }
// });

// 🔶 practice project and event

// let inp = document.querySelector("input");
// let chr = document.querySelector("#character");
// let lef = document.querySelector("#left");
// let upp = document.querySelector("#upperCase");
// let low = document.querySelector("#lowerCase");
// let num = document.querySelector("#number");
// let sym = document.querySelector("#symbol");

// document.addEventListener("input", () => {

//   if (inp.value.length > 0) {
//     chr.textContent = "dbc";
// } else {
//     chr.textContent = inp.value.length;
// }

//     // ⭕Upper case of length
//     //1️⃣Total cahcarcters
//     chr.textContent = inp.value.length

//     //2️⃣ characrts ko 20 se minus kerega
//     lef.textContent = inp.value.length - 20

//     //3️⃣Find all uppercase
//     let upperLetters = inp.value.match(/[A-Z]/g)
//     let count;

//     //4️⃣ Check agar uppercase mila hai to count karo, warna 0
//     if (upperLetters) {
//         count = upperLetters.length
//     }

//     else {
//         count = 0;
//     }
//     //5️⃣ Show uppercase count
//     upp.textContent = count



//     // ⭕Lower case of length
//     let lowerLetters = inp.value.match(/[a-z]/g);
//     let counter;

//     if (lowerLetters) {
//         counter = lowerLetters.length
//     }
//     else {
//         counter = 0;
//     }
//     low.textContent = counter


//     // ⭕Numbers of length
//     let numbers = inp.value.match(/[1-9]/g)
//     let countNum;

//     if (numbers) {
//         countNum = numbers.length
//     }
//     else {
//         countNum = 0;
//     }
//     num.textContent = countNum;



//     // ⭕symbol of length
//     let symbol = inp.value.match(/[@!#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g);
//     let countSymbol;

//     if (symbol) {
//         countSymbol = symbol.length
//     }
//     else {
//         countSymbol = 0
//     }

//     sym.textContent = countSymbol;
// })


//  ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// 🔶 Form checked to form
// let nm = document.querySelector("#name")
// let form = document.querySelector("form")

// form.addEventListener("submit", (item) => {
//     item.preventDefault()


//     if (nm.value.length <= 2) {
//         document.querySelector("#hide").style.display = "initial"
//     }
//     else {
//         document.querySelector("#hide").style.display = "none"
//     }
// })

//  🔶 practice -1
// let email = document.querySelector("#email")
// let password = document.querySelector("#password")
// let form = document.querySelector("#form")

// form.addEventListener("sumbit", (dets)=>{
//     dets.preventDefault()
//    console.log(dets);

// })




// 25-10-2025
// saturday

// const ul = document.querySelector("ul");
// ul.className += " smit"
// console.log(ul);

// let one = document.getElementById("delete");

// one.addEventListener("click", ()=>{
//     one.remove()
    
// })

