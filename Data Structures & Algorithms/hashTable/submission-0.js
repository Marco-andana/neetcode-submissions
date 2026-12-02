/**
 * HashTable Node
 */
class Node {
    /**
     * @param {number} key - Key for the node
     * @param {number} value - Value for the node
     */
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}

/**
 * HashTable Implementation
 */
class HashTable {
    /**
     * @param {number} capacity - Initial capacity of the HashTable
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.table = new Array(this.capacity).fill(null);
    }

    /**
     * Simple hash function based on modulo of the capacity
     * @param {number} key - The key to be hashed
     * @returns {number} The index after hashing
     */
    hashFunction(key) {
        return key % this.capacity;
    }

    /**
     * Insert a key-value pair into the HashTable
     * @param {number} key - Key to insert
     * @param {number} value - Value to insert
     * @return {void}
     */
    insert(key, value) {
        const index = this.hashFunction(key);
        let node = this.table[index];

        if (!node) {
            this.table[index] = new Node(key, value);
            this.size++;
        } else {
            let prev = null;
            while (node) {
                if (node.key === key) {
                    node.value = value;
                    return;
                }
                prev = node;
                node = node.next;
            }
            prev.next = new Node(key, value);
            this.size++;
        }

        if (this.size / this.capacity >= 0.5) {
            this.resize();
        }
    }

    /**
     * Retrieve value associated with a key
     * @param {number} key - Key to look for
     * @returns {number} Value associated with the key or -1 if not found
     */
    get(key) {
        const index = this.hashFunction(key);
        let node = this.table[index];

        while (node) {
            if (node.key === key) {
                return node.value;
            }
            node = node.next;
        }

        return -1;
    }

    /**
     * Remove key-value pair associated with the key
     * @param {number} key - Key to remove
     * @returns {boolean} True if removal was successful, false otherwise
     */
    remove(key) {
        const index = this.hashFunction(key);
        let node = this.table[index];
        let prev = null;

        while (node) {
            if (node.key === key) {
                if (prev) {
                    prev.next = node.next;
                } else {
                    this.table[index] = node.next;
                }
                this.size--;
                return true;
            }
            prev = node;
            node = node.next;
        }

        return false;
    }

    /**
     * Get the current size of the HashTable
     * @returns {number} Current size
     */
    getSize() {
        return this.size;
    }

    /**
     * Get the current capacity of the HashTable
     * @returns {number} Current capacity
     */
    getCapacity() {
        return this.capacity;
    }

    /**
     * Resize the HashTable
     * @return {void}
     */
    resize() {
        const newCapacity = this.capacity * 2;
        const newTable = new Array(newCapacity).fill(null);

        for (let node of this.table) {
            while (node) {
                const index = node.key % newCapacity;
                if (newTable[index] === null) {
                    newTable[index] = new Node(node.key, node.value);
                } else {
                    let newNode = newTable[index];
                    while (newNode.next) {
                        newNode = newNode.next;
                    }
                    newNode.next = new Node(node.key, node.value);
                }
                node = node.next;
            }
        }

        this.capacity = newCapacity;
        this.table = newTable;
    }
}
