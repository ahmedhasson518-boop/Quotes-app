var arrayText =[
    {
        "author":"--Elbert Hubbard",
        "quote":"Do not take life too seriously. You will not get out alive."

    },
    {
        "author":"--Nelson Mandela",
        "quote":"Resentment is like drinking poison and waiting for your enemies to die."
    },
    {
        "author":"--Frank Sinatra",
        "quote":"The best revenge is massive success."
    },
    {
        "author":"--Epictetus",
        "quote":"It's not what happens to you, but how you react to it that matters."
    }
]


function randomSelector(arraylength)
{
    return Math.floor(Math.random() * arraylength);


}
function generateQuote()
{
    var randomNumber = randomSelector(arrayText.length)
    document.getElementById("quotwOutput").innerHTML = ' " ' + arrayText[randomNumber].quote + ' " ';
    document.getElementById("authorOutput").innerHTML = ' - '+ arrayText[randomNumber].author + ' - ';
}