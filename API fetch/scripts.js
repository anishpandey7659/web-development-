const URL = "https://cataas.com/api/cats?tags=cute";
const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2");
const btn3 = document.querySelector("#btn3");
const imgPlace=document.querySelector("#cat-img");
const imgPlace1=document.querySelector("#cat-img1");
const imgPlace2=document.querySelector("#cat-img2");

const getFact = async (i) => {
    console.log("Getting API data:");
    let response = await fetch(URL);
    let data = await response.json();

    // get image id
    let id = data[i].id;

    // create image URL
    let imgURL = `https://cataas.com/cat/${id}`;
    console.log("Clicked",i)
    // display in HTML
    if(i===0){
        imgPlace.src= imgURL;
    }else if(i===1){
        imgPlace1.src= imgURL;
    }else{
        imgPlace2.src=imgURL
    }
    
};

btn1.addEventListener("click", () => {
        // Call getFact with the button number (index + 1)
         getFact(0); 
});
btn2.addEventListener("click", () => {
        // Call getFact with the button number (index + 1)
         getFact(1); 
});
btn3.addEventListener("click", () => {
        // Call getFact with the button number (index + 1)
         getFact(2); 
});
