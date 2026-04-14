let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));

function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

let count = 0;
for (let x = L; x <= R; x++) {
    if (x % K === 0) {
        let strX = x.toString();
        if (!strX.includes('0')) {
            let sum = 0;
            for (let char of strX) {
                sum += parseInt(char);
            }
            if (isPrime(sum)) {
                count++;
            }
        }
    }
}
alert(count);