let a=[10,10,20,30,50];
let b=true;
for(let i=0;i<a.length;i++)
{
    for(let j=i;j<a.length;j++)
    {
        if(a[i]==a[j] && i!=j)
        {
            b=false;
            console.log(a[i]+" is a duplicate")
            break;
        }
    }
}

if(b)
{
   console.log("No Duplicates are found")
}

