let person={
    Name:"Vinu",
    LName:"PM",
    Age:29,
    Height:5
}


//To read one property of object
console.log(person["Name"]);

console.log(person.Age)

//To Update Property
person.Height=6;
person.Name="Geethu"
console.log(person["Name"])
console.log(person.Height)


//To insert new Value

person.PhoneNummber=9741705097
console.log(person.PhoneNummber)


//To Delete value
delete person.Height;
console.log(person.Height)

//To read each property
for(let x in person)
{
    console.log(x)
}


//Tp read value associated with each property
for(let x in person)
{
    console.log(person[x])
}


//Object with methods

let employee={
    name:"VINU",
    age:25,
    Sal:300000,
    bonous:function ()
    {
        let bon=(this.Sal*30)/100;   // we should use this key word to access any value with in object
        return bon;
    },
    retirment:function ()
    {
        return 60-this.age;
    }
};     // We shoudl end with semicolon if we have method in object

console.log(employee.bonous()) // We should use () if we want to access mthod
console.log(employee.retirment())

