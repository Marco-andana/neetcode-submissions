class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let l = 0, r = 1
        let output
        let max = 0
        for(let i = 0; i < prices.length; i++) {
             if(prices[l] < prices[r]) {
                output = prices[r] - prices[l]
                max = Math.max(max, output)
            } else {
            l = r
            }
            r++
        }
        return max
    }
}
