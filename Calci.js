
function addnumbers()
{
    a=document.getElementById("input1").value;
    console.log("a value is"+a)
    b=document.getElementById("input2").value;
    console.log("b value is"+b)
    c=parseInt(a)+parseInt(b);
    document.getElementById("OutPut").innerHTML=c;

}
function Mulnumbers()
{
    a=document.getElementById("input1").value;
    console.log("a value is"+a)
    b=document.getElementById("input2").value;
    console.log("b value is"+b)
    c=parseInt(a)*parseInt(b);
    document.getElementById("OutPut").innerHTML=c;

}
function SUbnumbers()
{
    a=document.getElementById("input1").value;
    console.log("a value is"+a)
    b=document.getElementById("input2").value;
    console.log("b value is"+b)
    c=parseInt(a)-parseInt(b);
    document.getElementById("OutPut").innerHTML=c;

}
document.getElementById("button").onclick=addnumbers
document.getElementById("button1").onclick=SUbnumbers
document.getElementById("button2").onclick=Mulnumbers