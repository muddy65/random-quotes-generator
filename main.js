const quotes =document.getElementById("quotes");
const authors =document.getElementById("author");
const nextBtn = document.getElementById("next");

async function getQuote()
{
    quotes.innerText = "Loading..🫴!";

    try{
    let response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();
    console.log(data);
    quotes.innerHTML = `👉 ${data.quote}`;
    authors.innerHTML = data.author;
    authors.style.fontStyle = "italic" ;

    }
    catch{
        quotes.innerText = "Oops . unable to load quote";
        console.log("cannot fetch quote");
    }

}

nextBtn.addEventListener("click",()=>{
    getQuote();
});