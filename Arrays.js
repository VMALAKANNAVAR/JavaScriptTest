let a = [1, 2, 3, 4];
let b = new Array(1, 2, 3, 4);

console.log(b)

for (let c in a) {
    console.log(c)
}


console.log(a[3])// to fetch value from specific index
a[3] = 1000;// To update array at index
console.log(a)

let d = [1, 1.1, "VINU", true, null]// We store any value in to the array
console.log(d[4])

//Storing object into array

let per = {
    Name: "VINU",
    LName: "PM",
    Age: 29
}

let per2 = {
    Name: "VINU",
    LName: "PM",
    Age: 29
}

let e = [per, per2]
console.log(e)


//Using loop to create object array
let count = 0;
let arr = [];
while (count < 5) {
    let per = {
        Name: "VINU" + count,
        Lname: "PM" + count,
        Age: 29
    }
    arr[count]=per;
    count++;
}

console.log(arr)
