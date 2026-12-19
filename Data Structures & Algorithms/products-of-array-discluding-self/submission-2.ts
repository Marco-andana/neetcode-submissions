class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const n = nums.length
        let ans = []
        const prefix = new Array<number>(n).fill(0)
        let leftRunning = 1
        for(let i = 0; i < n; i++) {
            prefix[i] = leftRunning;
            leftRunning *= nums[i]
        }


        const suffix = new Array<number>(n).fill(0)
        let rightRunning = 1;
        for(let i = n-1; i >= 0; i--) {
            suffix[i] = rightRunning;
            rightRunning *= nums[i]
        }

        for (let i = 0; i <= n - 1; i++) {
            ans.push(suffix[i] * prefix[i])
        }
        return ans
    }
}
