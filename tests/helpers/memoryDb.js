'use strict';

/**
 * In-memory test double for the subset of the MongoDB driver API that
 * src/db/store.js uses. It supports equality and the $lt filter, plus $set
 * and $inc updates used by the store.
 */
function matches(doc, filter) {
  return Object.entries(filter).every(([key, value]) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return Object.entries(value).every(([operator, operand]) => {
        if (operator === '$lt') return doc[key] < operand;
        return false;
      });
    }
    return doc[key] === value;
  });
}

function createMemoryDb() {
  const collections = new Map();
  const getDocs = (name) => {
    if (!collections.has(name)) collections.set(name, []);
    return collections.get(name);
  };

  return {
    collection(name) {
      const docs = getDocs(name);
      return {
        async insertOne(doc) { docs.push({ ...doc }); return { insertedId: doc._id }; },
        async findOne(filter) {
          const found = docs.find((d) => matches(d, filter));
          return found ? { ...found } : null;
        },
        find(filter) {
          return { toArray: async () => docs.filter((d) => matches(d, filter)).map((d) => ({ ...d })) };
        },
        async updateOne(filter, update) {
          const found = docs.find((d) => matches(d, filter));
          if (found) {
            if (update.$set) Object.assign(found, update.$set);
            if (update.$inc) {
              Object.entries(update.$inc).forEach(([key, amount]) => {
                found[key] = (found[key] || 0) + amount;
              });
            }
          }
          return { matchedCount: found ? 1 : 0 };
        },
        async deleteOne(filter) {
          const index = docs.findIndex((d) => matches(d, filter));
          if (index >= 0) docs.splice(index, 1);
          return { deletedCount: index >= 0 ? 1 : 0 };
        },
      };
    },
  };
}

module.exports = { createMemoryDb };
