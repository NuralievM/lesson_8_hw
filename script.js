function getMax(numbers=[]){
    var max=null;
    for (let i = 0; i< numbers.length; i++) {
        var number = numbers[i];
        if (typeof number !=="number"){
            console.log("Массив состоит не из чисел");
            return
        } else {
            if(number>max){
                max=number
            } 
        }   
    }
    console.log("Максимальное число массива:", max)
    return max;
}
getMax([1,2,3])
getMax([2,{a:1},3])
getMax([2,3,"a"])
getMax([1,2,3,4,[5,6]])
getMax([63,95,24])
