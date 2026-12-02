class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length
        const res = new Array(n)
        for(let i = 0; i < n; i++) {
            let total = 1
            for(let j = 0; j < n; j++) {
                if(i !== j) {
                    total *= nums[j]
                } 
                res[i] = total
            }
            
        }return res
    }
}
