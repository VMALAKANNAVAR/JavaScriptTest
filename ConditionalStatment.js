
// If Stament----------------------------------------
let x="VINU";
let y="VINU";
if(x>y)
{
    console.log("x is greater then y");
    console.log(typeof(x));
}
else
{
    console.log("y is greater then x")
    console.log(typeof(y));
}


// If else------------------------------------------
let number=11;
if(number%2==0)
{
    console.log("number is even number");
}
else
{
    console.log("Number is odd nmumber ")
}


//else if ---------------------------------------------
let a=10,b=10,c=0;
if(a>b&& a>c)
{
    console.log("a is larget number")
}
else if(b>a && b>c)
{
    console.log("b is greater number")
}
else if(c>a&& c>b)
{
    console.log("c is greater")
}
else
{
    console.log("In valid check being done")
}


// switch --------------------------------------------
let week=1;
switch(week)
{
    case 1: console.log("week 1");
        break;
    case 2: console.log("week 2");
        break;
    case 3: console.log("week 2");
        break;
    default: console.log(" Invalid week given");
}
