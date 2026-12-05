let a =[1,2,3,4,"Elnur","Samir",true,3.1415,false,"Jimmy"];
let strings =[];
let numbers = [];
let boolean = [];
for(let i =0;i<a.length;i++){
    let element = a[i]
    if(isNaN(element)){
        strings.push(element);
    }else if(element===true || element === false){
        boolean.push(element);
    }else if(element === 3.1415){
        index = `Index of pi ${a.indexOf(element)}`
    }else if(!isNaN(element)){
        numbers.push(element);
    }
}
console.log(strings,boolean,numbers,index)
