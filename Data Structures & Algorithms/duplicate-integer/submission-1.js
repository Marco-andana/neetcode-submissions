class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const safe = new Set()
        for (let i = 0; i < nums.length; i++) {
            if(safe.has(nums[i])) return true
            else safe.add(nums[i])
        }
        return false
    }
}
