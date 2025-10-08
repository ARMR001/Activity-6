// 1

function sayHello() {
  return "Hello, World!";
}
function addNumbers() {
  return 5 + 3;
}
function executeCallback(callback) {
  return callback();
}

console.log(executeCallback(sayHello));
console.log(executeCallback(addNumbers));

// 2
function createGreeter(name) {
  return function () {
    console.log("Hello, " + name + "!");
  };
}

const greetJohn = createGreeter("John");
greetJohn();

const greetMary = createGreeter("Mary");
greetMary();
