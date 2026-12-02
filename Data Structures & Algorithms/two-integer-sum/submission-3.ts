class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numsMap = new Map<number, number>()
        let b = 0;
        let a = 0
        for(let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]

         if(numsMap.has(diff)) {
            return [i, numsMap.get(diff)]
         }
         numsMap.set(nums[i], i)
        }
    }
}
