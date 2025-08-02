// HashMap implementation with collision handling and dynamic resizing
class HashMap {
    constructor(loadFactor = 0.75, capacity = 16) {
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }

    // Hash function with modulo inside loop to prevent integer overflow
    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        
        return hashCode;
    }

    // Helper method to check if we need to grow the hash map
    shouldGrow() {
        return this.size >= this.capacity * this.loadFactor;
    }

    // Helper method to grow the hash map capacity
    grow() {
        console.log(`Growing hash map from capacity ${this.capacity} to ${this.capacity * 2}`);
        
        // Store old buckets and create new ones
        const oldBuckets = this.buckets;
        const oldCapacity = this.capacity;
        
        // Double the capacity and create new buckets
        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
        
        // Rehash all existing entries
        for (let i = 0; i < oldCapacity; i++) {
            const bucket = oldBuckets[i];
            for (const [key, value] of bucket) {
                this.set(key, value);
            }
        }
        
        console.log(`Growth complete. New capacity: ${this.capacity}, Load factor: ${(this.size / this.capacity).toFixed(2)}`);
    }

    // Set method - adds or updates key-value pairs
    set(key, value) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        // Check if key already exists (update case)
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i][1] = value; // Update existing value
                return;
            }
        }
        
        // Key doesn't exist, add new entry
        bucket.push([key, value]);
        this.size++;
        
        // Check if we need to grow
        if (this.shouldGrow()) {
            this.grow();
        }
    }

    // Get method - retrieves value by key
    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (const [storedKey, value] of bucket) {
            if (storedKey === key) {
                return value;
            }
        }
        
        return null;
    }

    // Has method - checks if key exists
    has(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (const [storedKey] of bucket) {
            if (storedKey === key) {
                return true;
            }
        }
        
        return false;
    }

    // Remove method - removes key-value pair
    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                this.size--;
                return true;
            }
        }
        
        return false;
    }

    // Length method - returns number of stored keys
    length() {
        return this.size;
    }

    // Clear method - removes all entries
    clear() {
        this.buckets = new Array(this.capacity).fill(null).map(() => []);
        this.size = 0;
    }

    // Keys method - returns array of all keys
    keys() {
        const keysArray = [];
        for (const bucket of this.buckets) {
            for (const [key] of bucket) {
                keysArray.push(key);
            }
        }
        return keysArray;
    }

    // Values method - returns array of all values
    values() {
        const valuesArray = [];
        for (const bucket of this.buckets) {
            for (const [, value] of bucket) {
                valuesArray.push(value);
            }
        }
        return valuesArray;
    }

    // Entries method - returns array of [key, value] pairs
    entries() {
        const entriesArray = [];
        for (const bucket of this.buckets) {
            for (const entry of bucket) {
                entriesArray.push([entry[0], entry[1]]);
            }
        }
        return entriesArray;
    }

    // Helper method to display hash map info
    displayInfo() {
        console.log(`HashMap Info:`);
        console.log(`Capacity: ${this.capacity}`);
        console.log(`Size: ${this.size}`);
        console.log(`Load Factor: ${this.loadFactor}`);
        console.log(`Current Load: ${(this.size / this.capacity).toFixed(2)}`);
        console.log(`Buckets with entries: ${this.buckets.filter(bucket => bucket.length > 0).length}`);
        
        // Show bucket distribution
        const bucketLengths = this.buckets.map(bucket => bucket.length);
        const maxBucketLength = Math.max(...bucketLengths);
        console.log(`Max bucket length: ${maxBucketLength}`);
        console.log(`Average bucket length: ${(this.size / this.capacity).toFixed(2)}`);
        console.log('---');
    }
}

// Extra Credit: HashSet implementation
class HashSet {
    constructor(loadFactor = 0.75, capacity = 16) {
        this.hashMap = new HashMap(loadFactor, capacity);
    }

    // Add method - adds a key to the set
    add(key) {
        this.hashMap.set(key, true); // Value doesn't matter, just use true
    }

    // Has method - checks if key exists in set
    has(key) {
        return this.hashMap.has(key);
    }

    // Remove method - removes key from set
    remove(key) {
        return this.hashMap.remove(key);
    }

    // Size method - returns number of keys in set
    size() {
        return this.hashMap.length();
    }

    // Clear method - removes all keys
    clear() {
        this.hashMap.clear();
    }

    // Keys method - returns array of all keys (same as values for a set)
    keys() {
        return this.hashMap.keys();
    }

    // Values method - returns array of all keys (sets only have keys)
    values() {
        return this.hashMap.keys();
    }

    // Display info
    displayInfo() {
        console.log(`HashSet Info:`);
        console.log(`Size: ${this.size()}`);
        console.log(`Keys: [${this.keys().join(', ')}]`);
        console.log('---');
    }
}

// ==============================================
// TESTING THE HASH MAP AS SPECIFIED
// ==============================================

console.log("=== TESTING HASH MAP ===\n");

// Create a new HashMap instance with load factor 0.75
const test = new HashMap();
console.log("Created new HashMap with load factor 0.75");
test.displayInfo();

// Populate the hash map with the specified data
console.log("Populating hash map with initial data...");
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("After adding 12 items:");
test.displayInfo();

// Test overwriting existing values
console.log("Testing overwriting existing values...");
const originalLength = test.length();
test.set('apple', 'green'); // Overwrite apple
test.set('banana', 'brown'); // Overwrite banana
test.set('carrot', 'purple'); // Overwrite carrot

console.log(`Length before overwrites: ${originalLength}`);
console.log(`Length after overwrites: ${test.length()}`);
console.log(`Apple is now: ${test.get('apple')}`);
console.log(`Banana is now: ${test.get('banana')}`);
console.log(`Carrot is now: ${test.get('carrot')}`);

// Add the final item to trigger growth
console.log("\nAdding 'moon' to trigger growth...");
test.set('moon', 'silver');

console.log("After adding 'moon' (should trigger growth):");
test.displayInfo();

// Test overwriting after growth
console.log("Testing overwriting after growth...");
test.set('moon', 'bright silver');
test.set('lion', 'majestic golden');
console.log(`Moon is now: ${test.get('moon')}`);
console.log(`Lion is now: ${test.get('lion')}`);
console.log(`Length after overwrites: ${test.length()}`);

// Test all other methods
console.log("\n=== TESTING ALL METHODS ===\n");

// Test get method
console.log("Testing get method:");
console.log(`get('apple'): ${test.get('apple')}`);
console.log(`get('nonexistent'): ${test.get('nonexistent')}`);

// Test has method
console.log("\nTesting has method:");
console.log(`has('elephant'): ${test.has('elephant')}`);
console.log(`has('zebra'): ${test.has('zebra')}`);

// Test remove method
console.log("\nTesting remove method:");
console.log(`remove('hat'): ${test.remove('hat')}`);
console.log(`remove('nonexistent'): ${test.remove('nonexistent')}`);
console.log(`Length after removing 'hat': ${test.length()}`);
console.log(`has('hat'): ${test.has('hat')}`);

// Test keys, values, and entries
console.log("\nTesting keys, values, and entries:");
console.log(`keys(): [${test.keys().join(', ')}]`);
console.log(`values(): [${test.values().join(', ')}]`);
console.log(`entries():`, test.entries());

// Test length method
console.log(`\nlength(): ${test.length()}`);

// Test clear method
console.log("\nTesting clear method:");
test.clear();
console.log(`After clear - length(): ${test.length()}`);
console.log(`After clear - keys(): [${test.keys().join(', ')}]`);

// ==============================================
// TESTING HASH SET (Extra Credit)
// ==============================================

console.log("\n=== TESTING HASH SET (Extra Credit) ===\n");

const hashSet = new HashSet();
console.log("Created new HashSet");

// Add some values
hashSet.add('apple');
hashSet.add('banana');
hashSet.add('carrot');
hashSet.add('apple'); // Duplicate, should not increase size

console.log("After adding items:");
hashSet.displayInfo();

// Test has method
console.log(`has('apple'): ${hashSet.has('apple')}`);
console.log(`has('grape'): ${hashSet.has('grape')}`);

// Test remove method
console.log(`remove('banana'): ${hashSet.remove('banana')}`);
console.log("After removing banana:");
hashSet.displayInfo();

// Add more items to test growth
const fruits = ['grape', 'orange', 'kiwi', 'mango', 'peach', 'plum', 'cherry', 'berry', 'melon', 'papaya'];
fruits.forEach(fruit => hashSet.add(fruit));

console.log("After adding many fruits:");
hashSet.displayInfo();

// Test clear
hashSet.clear();
console.log("After clear:");
hashSet.displayInfo();

// ==============================================
// PERFORMANCE AND COLLISION TESTING
// ==============================================

console.log("\n=== COLLISION AND PERFORMANCE TESTING ===\n");

const collisionTest = new HashMap(0.75, 4); // Small capacity to force collisions
console.log("Testing with small capacity (4) to demonstrate collision handling:");

// Add items that might collide
const testItems = ['a', 'aa', 'aaa', 'aaaa', 'b', 'bb', 'bbb', 'bbbb'];
testItems.forEach((item, index) => {
    collisionTest.set(item, `value${index}`);
    console.log(`Added '${item}' -> 'value${index}', hash: ${collisionTest.hash(item)}`);
});

console.log("\nFinal collision test state:");
collisionTest.displayInfo();
console.log("All entries:", collisionTest.entries());