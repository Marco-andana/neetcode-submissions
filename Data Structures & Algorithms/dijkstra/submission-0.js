/**
 * const { PriorityQueue, MaxPriorityQueue, MinPriorityQueue } = require('@datastructures-js/priority-queue');
 */

class Solution {
    /**
     * Implementation for Dijkstra's shortest path algorithm
     * @param {number} n Number of nodes in the graph
     * @param {number[][]} edges List of edges [src, dst, weight]
     * @param {number} src Source node
     * @returns {Object} Shortest distances from source node to other nodes
     */
    shortestPath(n, edges, src) {
        const adj = {};
        for (let i = 0; i < n; i++) {
            adj[i] = [];
        }

        for (const [s, d, w] of edges) {
            adj[s].push([d, w]);
        }

        const shortest = {};
        const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
        minHeap.enqueue([0, src]);

        while (!minHeap.isEmpty()) {
            const [w1, n1] = minHeap.dequeue();
            if (shortest.hasOwnProperty(n1)) {
                continue;
            }
            shortest[n1] = w1;

            for (const [n2, w2] of adj[n1]) {
                if (!shortest.hasOwnProperty(n2)) {
                    minHeap.enqueue([w1 + w2, n2]);
                }
            }
        }

        for (let i = 0; i < n; i++) {
            if (!shortest.hasOwnProperty(i)) {
                shortest[i] = -1;
            }
        }

        return shortest;
    }
}
