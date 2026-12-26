class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let right = 0
        let left = s.length - 1

        while(right < left) {
            while (right < left && !this.alphaNum(s[right])) {
                right++
            }
            while (left > right && !this.alphaNum(s[left])) {
                left--
            }
            if(s[right].toLowerCase() !== s[left].toLowerCase()) {
                return false
            }
                right++
                left--
        }
        return true
    }

        alphaNum(c: string): boolean {
        return (
            (c >= 'A' && c <= 'Z') ||
            (c >= 'a' && c <= 'z') ||
            (c >= '0' && c <= '9')
        );
    }
}
