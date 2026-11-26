/// https://leetcode.com/submissions/detail/2203836779/

/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if (x < 0 || (x % 10 === 0 && x !== 0)) {
    return false;
  }

    let rev = 0

    while(x > rev){
        const lastdigit = x%10;
        rev = rev*10 + lastdigit;
        x = Math.floor(x / 10);
    }

    return x === rev || x === Math.floor(rev / 10);
};
