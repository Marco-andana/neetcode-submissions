class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numbers = new Set<number>()
        let flag = 0
        for (const num of nums) {
            if(numbers.has(num)) return true
            numbers.add(num)
        }
        return false
    }}
