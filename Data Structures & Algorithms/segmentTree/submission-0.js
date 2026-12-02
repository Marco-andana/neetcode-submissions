/**
 * Segment Tree Node
 */
class Node {
    /**
     * @param {number} total - Sum of the segment
     * @param {number} L - Left boundary of the segment
     * @param {number} R - Right boundary of the segment
     */
    constructor(total, L, R) {
        this.sum = total;
        this.left = null;
        this.right = null;
        this.L = L;
        this.R = R;
    }
}

/**
 * Implementation for Segment Tree
 */
class SegmentTree {
    /**
     * @param {number[]} nums - Array of integers
     */
    constructor(nums) {
        this.root = this.build(nums, 0, nums.length - 1);
    }

    /**
     * Recursive function to build the segment tree
     * @param {number[]} nums - Array of numbers
     * @param {number} L - Left boundary
     * @param {number} R - Right boundary
     * @returns {Node} Root node of the segment tree
     */
    build(nums, L, R) {
        if (L === R) {
            return new Node(nums[L], L, R);
        }

        const M = Math.floor((L + R) / 2);
        const root = new Node(0, L, R);
        root.left = this.build(nums, L, M);
        root.right = this.build(nums, M + 1, R);
        root.sum = root.left.sum + root.right.sum;
        return root;
    }

    /**
     * Update the value at the given index
     * @param {number} index - Index to update
     * @param {number} val - New value
     */
    update(index, val) {
        this.updateHelper(this.root, index, val);
    }

    /**
     * Helper function for update
     * @param {Node} root - Root node of the segment
     * @param {number} index - Index to update
     * @param {number} val - New value
     */
    updateHelper(root, index, val) {
        if (root.L === root.R) {
            root.sum = val;
            return;
        }

        const M = Math.floor((root.L + root.R) / 2);
        if (index > M) {
            this.updateHelper(root.right, index, val);
        } else {
            this.updateHelper(root.left, index, val);
        }
        root.sum = root.left.sum + root.right.sum;
    }

    /**
     * Query the sum of a range [L, R]
     * @param {number} L - Left boundary
     * @param {number} R - Right boundary
     * @returns {number} Sum of the range [L, R]
     */
    query(L, R) {
        return this.queryHelper(this.root, L, R);
    }

    /**
     * Helper function for query
     * @param {Node} root - Root node of the segment
     * @param {number} L - Left boundary
     * @param {number} R - Right boundary
     * @returns {number} Sum of the range [L, R]
     */
    queryHelper(root, L, R) {
        if (L <= root.L && root.R <= R) {
            return root.sum;
        }

        if (R < root.L || L > root.R) {
            return 0;
        }

        return (
            this.queryHelper(root.left, L, R) +
            this.queryHelper(root.right, L, R)
        );
    }
}
