class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let accum = ""

        for (let str of strs) {
            let leng = str.length
            let fin = leng+"#"+str
            accum += fin
        }
        return accum
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const res = []
        let i = 0

        while(i < str.length) {
            let j = i
            do {
                j++
            } while(str[j] !== "#")
            let len = Number(str.slice(i, j))
            let start = j + 1
            let end = j + 1 + len

            res.push(str.slice(start, end))
            i = j + 1 + len
        }
        return res
    }
}
