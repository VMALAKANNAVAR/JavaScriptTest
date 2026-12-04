//Normal class
class student {
    start(id, name, lname) {
        this.id = id;
        this.name = name;
        this.Lname = lname;

    }

    end() {
        console.log(this.id + " " + this.name + " " + this.Lname)
    }
}

let std = new student();
std.start(1, "VINU", "PM")
std.end();


//Class with interface
class student1 {
    constructor(id, name, lname) {
        this.id = id;
        this.name = name;
        this.Lname = lname;

    }

    end() {
        console.log(this.id + " " + this.name + " " + this.Lname)
    }
}
let std1 = new student1(2, "GEE", "PM");

std1.end();

//Practice

class A {
    test() {
        let obj = {
            name: "VINU",
            Lname: "PM",
            PHNUM: 9741705097,
            Sal: 3000000,
            bonous:function ()
                {
                    return (this.Sal*30)/100
                }
        }
console.log(obj.bonous())

    }
}

let a1=new A();
a1.test()