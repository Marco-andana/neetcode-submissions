class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const strMap = new Map<string, string[]>()
        for (const str of strs) {
            const sorted = str.split("").sort().join("")
            if(!strMap.has(sorted)) {
                strMap.set(sorted, [])
            }
            
                strMap.get(sorted)!.push(str)
        }
return Array.from(strMap.values())
    }
}
