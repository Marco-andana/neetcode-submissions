class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const a = new Map<string, number>();
        const b = new Map<string, number>();
        if (s.length !== t.length) return false
        for (const s1 of s) {
                a.set(s1, (a.get(s1) ?? 0) + 1)
        }
        

        for (const t1 of t) {
            b.set(t1, (b.get(t1) ?? 0) + 1)
        }

        for (const[string, valA] of a) {
            const valB = b.get(string) 
            console.log(valB)
            console.log(valA)
            if (valA !== valB || !b.has(string)) {
                return false
            }
            }
            return true
    }
}