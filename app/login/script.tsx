//variable type must be declared and cannot be used for another type, for example 
let myName:string = "josh"

//myName cannot be used for another data type except strings

//type any can use all data types but not advisable in production e.g 
let isDone:any;

//more than one variable type can also be declared eg 
let count: string|number = 30 

//array 
//has to be declared 
//can also use one or more variable type eg
// array with just number will not allow other type to be added 

 const arr1 : number[] = [1,2,3,4,5]
 const arr2 : Array<number> = [1,2,3,4,5]  //same output as the one up and can also only allow number 
 const arr3 : (number|string)[] = [1,"two",3,"four",5] //allows both num and str
 const arr4 : Array<number|boolean|string> = [1,2,true,4,false, "five"]

 //tuple - array with predefined data type and it is strict to the predefined index //only for arrays 
 const tupTest: [string, number, boolean] = ["oaso", 1, true]


//object 
// const user: {fullname:string, age:number, height:string, career?:string} = { 
//     fullname: "Pam Josh",
//     age: 18,
//     height: "7ft", 
//     career: "Agbegilodo"  //using '?' make the field optional
// }

const user: User = { 
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo"  //using '?' make the field optional
}

//functions
 const addNum=(num1:number, num2:number):string=>{  //meant to return a string only  //can also be set to void ie retun nothing  // it can also accept more than one data type with (|)  //parameters are also given a data type 
    const newNum  = num1+num2 
    return String(newNum);  //was converted to string so the result can be the right data type
    
    return "cpscpam"
 }  

 type User = {
    fullname:string,
    age:number,
    height:string,
    career?:string
}   // this is a way to use a variable to declare all the important data types 

 interface Users {
    fullname:string,
    age:number,
    height:string,
    career?:string
}  //same thing 

const allUsers: User[] = [  // all the users types was declared at one with this line
    { 
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo"  
},
{ 
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo" 
},
{ 
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo"  
}

]

type UserWithRole = User&{  // this add an additional data type "isAdmin" so type UserwithRoles must contain the field "isAdmin"
    isAdmin:boolean
}


const admin:UserWithRole = {
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo",
    isAdmin: true

}

//user and userwithRoles can be used together some fields will have isAdmin and some will not eithout throwing an error ie const twotypes = (user||UserwithRoles    )


//using interface 

interface UserwithRoles extends Users{
    isAdmin:boolean
}

const Admin:UserwithRoles = {   //using the interface method
    fullname: "Pam Josh",
    age: 18,
    height: "7ft", 
    career: "Agbegilodo",
    isAdmin: true

}


type simpleUser = Pick<User, "fullname"|"age">  //pick is used to select specific field from part of a field especially if you need little

type omitUser = Omit<User, "height" > // used to remove parts that are not needed for a specific operation


//fakestoreapi.com/products

//(FCP) first contentful paint - is the amount of time it take for your browser to load 