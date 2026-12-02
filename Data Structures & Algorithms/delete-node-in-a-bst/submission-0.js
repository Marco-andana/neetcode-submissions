/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} key
     * @return {TreeNode}
     */
    minValueNode(root) {
        let curr = root
        while(curr != null && curr.left != null) {
            curr = curr.left
        }
        return curr
    }

    deleteNode(root, key) {
        if(!root) return root

        if(key > root.val) {
            root.right = this.deleteNode(root.right, key)
        } else if(key < root.val) {
            root.left = this.deleteNode(root.left, key)
        } else {
            if(!root.left) {
                return root.right
            } else if(!root.right) {
                return root.left
            } else {
                let minNode = this.minValueNode(root.right)
                root.val = minNode.val
                root.right = this.deleteNode(root.right, minNode.val)
            }
        }
        return root
    }
}
