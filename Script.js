// q1
function sumArray(arr) {
    sum=0
    arr=[10,3,5,7,8,12]
    for (let i = 0; i < arr.length; i++) {
        sum+=arr[i]   
    }
    console.log(sum);
}
sumArray()


// /////////////////////////////////////////////////////////////////////////////////

// q2
const arr =["islam","abdulrahman","ali","seraj","monther",]
let result = arr.filter(x => x.length > 4)
console.log(result)

// ///////////////////////////////////////////////////////////////////////////////

// q3

function countWords(str) {
    const cleanStr = str.trim();
    if (cleanStr.length === 0) {
        return {};}
    const words = cleanStr.split(/\s+/);
    const counts = {};
    for (let word of words) {
        if (counts[word]) {
            counts[word] += 1;}
         else {
            counts[word] = 1;}}
    return counts;
}
console.log(countWords("  hello   world hello "));

