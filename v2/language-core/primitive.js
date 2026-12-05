/*

All data falls in two categories:
1. Primitive -> Store single, immutable values directly.
    DS -> Single, raw value (no properties or methods)
    Mutability -> Immutable (the value itself cannot be altered (changed or modified in some way without
                  becoming something completely different))
    Assignment & coping -> Variables hold independent copies.
    Comparison(===) -> Compared by value (5 === 5 is true)
    Examples -> string, number, bigint, boolean, undefined, null, symbol


2. Objects -> Store mutable collections of properties by reference.
    DS -> Collection of key-value pairs and methods.
    Mutability -> Mutable (properties can be added, changed or deleted).
    Assignment & coping -> Variables point to the same memory location (copied by reference)
    Comparison(===) -> Compared by reference ({} === {} is false)
    Examples -> Plain objects({}), Array, Function, Date, Map, Set

*/

// Primitive
let a = 10;
let b = a;
b = 60;
console.log(a); // Changing the copy leaves the original untouched.

console.log("hi" === "hi"); // True (same value)

// Object
let user1 = { name: "sam" };
let user2 = user1;
user2.name = "shru";
console.log(user1.name); // Changing the reference leaves the original changed. (because both values share same reference).

console.log({ id: 1 } === { id: 1 }); // False (different memory references)

// Even though Primitives are not objects and have no methods of their own.
// You can still call methods (BTS, JS temporarily wraps the Primitive in an object
// (string or number, but null and undefined don't have wrapper objects), runs the method and immediately discards the wrapper).

// Formally, these methods work via temporary objects,
// but JavaScript engines are well tuned to optimize that internally, so they are not expensive to call.

console.log("hello".toUpperCase());
