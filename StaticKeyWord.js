class StaticKeyWord{

    static a=3200;
    b=20;
   static printer()
    {
        console.log("Hi")
    }
    end()
    {
        console.log("I am beauty")
    }

}

console.log(StaticKeyWord.a);
console.log(StaticKeyWord.printer());
let m=new StaticKeyWord();
console.log(m.b);
console.log(m.end())