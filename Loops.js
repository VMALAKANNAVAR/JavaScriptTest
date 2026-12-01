
// While loop ---------------------------
let x=20;
while(x>0)
{
    console.log(x);
    x--;
}


// Do while loop ------------------------------
x=20;
do{
    console.log(x)
    x++;
}while(x<20&& x<40)


//For loop --------------------------------------
let y=10;
for(let i=0;i<y;++i)
{
    console.log(i)
}


//Jemping Statments - Break and continue---------------------
VINU:
for(let i=1;i<10;i++)
{
    console.log(i);

    if(i==5)
    {
        break VINU;
    }
}

//Continue statment
for( let i=0;i<10;i++)
{
    if(i==5)
    {
        continue;// If i value become 5 it will continue from loop it will not execute next line of code
    }
    console.log(i)
}