class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let r = Math.max(...piles)
        let l = 1
        let res = r
        while(l <= r) {
            let m = Math.floor((l + r) / 2)
            let need = 0
            for(const p of piles) {
                
                need += Math.ceil(p / m)
            }
            if(need > h) l = m + 1
            else if(need <= h) {
                res = m
                r = m - 1
            }
        }
        return res
    }

}
