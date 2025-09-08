console.log("Hello World!");

const now = new Date();
console.log("Current time is: ", now.toISOString());

setTimeout(() => {
  console.log("async works");
}, 1000);

console.log("This prints before timeout.");
