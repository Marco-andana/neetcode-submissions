class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid) {
let ROWS = grid.length, COLS = grid[0].length

    function dfs(c, r, visit) {

        if(Math.min(r, c) < 0 || r === ROWS || c === COLS 
        || visit.has(`${r}-${c}`) || grid[r][c] ===1) {
            return 0
        }
        if(r == ROWS - 1 && c == COLS - 1) {
            return 1
        }
        visit.add(`${r}-${c}`)

        let count = 0
        count += dfs( c + 1, r, visit)
        count += dfs( c -1, r, visit)
        count += dfs(c, r+ 1, visit)
        count += dfs( c, r-1, visit)

        visit.delete(`${r}-${c}`)
        return count
    }
    return dfs(0, 0, new Set());
    }
}
