class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        let c = nums1.concat(nums2)
        c.sort((a,b) => a - b)
        let n = c.length
        if(n % 2 == 0) {
            
            return (c[n / 2 - 1] + c[n / 2]) / 2.0
        } else {
           return c[Math.floor(n/2)]
        }
    }
}
