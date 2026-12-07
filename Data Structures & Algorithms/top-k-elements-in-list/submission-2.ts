class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numMap = new Map<number, number>()
        const ans = []
        for (const num of nums) {
            const curNum = numMap.get(num) ?? 0;
            numMap.set(num, curNum + 1)
        }
        console.log(numMap)
        const sortByVal = Array.from(numMap.entries()).sort(
            (a, b) => b[1] - a[1]
        )
        console.log(sortByVal)
        for (let i = 0; i < k; i++) {
            ans.push(sortByVal[i][0])
            console.log(ans)
        }
        return ans
    }
}
