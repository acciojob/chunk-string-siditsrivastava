function stringChop(str, size) {
 let arr = [];

  if (str === null || str === "") {
        return null;
    }

  for(var i=0; i<str.length; i+=size){ // n = 2
    arr.push(str.slice(i,i+size))
  }
  
  
  return arr
	
}

// Do not change the code below
// const str = prompt("Enter String.");
// const size = prompt("Enter Chunk Size.");
alert(stringChop(str, size));
