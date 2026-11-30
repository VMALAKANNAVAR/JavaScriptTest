document.getElementById("demo").innerHTML="VINAYAK"
document.getElementById("demo2").innerHTML="GEETHU"
document.getElementById("ClickButton").onclick=displayDate;
function displayDate()
{
    document.getElementById("demo").innerHTML=Date();
}