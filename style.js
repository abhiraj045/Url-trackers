
const text = document.getElementById("text_el")
const btn = document.getElementById("button_el")
const sve = document.getElementById("button_sve")
const dlt = document.getElementById("button_el_dl")
let para = document.getElementById("task")
let para1 = document.getElementById("sve_item")
let arr = [];


let ledsstorage = JSON.parse(localStorage.getItem("arr"));


// if the value is truety ot nfalsy to chdck that we use this
if(ledsstorage){
    arr = ledsstorage;
    add_to_para(arr);
}

const tabs =[{url:"https://www.youtube.com/"}

]



btn.addEventListener("click", function () {
    console.log("hi")
    chrome.tabs.query({active:true,currentWindow:true},function(){
        
    })
    // var a = text.value;
    arr.push(tabs[0].url)
    
    localStorage.setItem("arr", JSON.stringify(arr))
    add_to_para(arr);
    text.value = "";
    
})

function add_to_para(input) {
     let listitem = "";
     for(let i = 0 ; i < input.length ; i++){

         
         listitem+= `<li><a href = ' ${input[i]}' target = '_blank'> ${input[i]}</a> </li>`;
    
    }
     para.innerHTML = listitem;
    }

dlt.addEventListener("click", function(){
    arr = []
    localStorage.clear();
    add_to_para(arr);
    text.value = "";
    
    
})

sve.addEventListener("click",function(){
    //push the url in arr
    arr.push(text.value);
    text.value = "";

    //store all the local storage -> save 

    localStorage.setItem("arr", JSON.stringify(arr));
    add_to_para(arr);   
  

})


