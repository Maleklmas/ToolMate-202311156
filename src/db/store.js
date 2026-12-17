'use strict';

const { randomUUID } = require('node:crypto');

/**
 * Data access layer. It uses only a small part of the MongoDB driver API
 * (insertOne, findOne, find().toArray(), updateOne, deleteOne with equality
 * filters), so the same code runs on MongoDB and on the in-memory test double.
 */
function createStore(db) {
  const col = (name) => db.collection(name);

  async function insert(name, doc) {
    const record = { _id: randomUUID(), ...doc, createdAt: new Date().toISOString() };
    await col(name).insertOne(record);
    return record;
  }

  const findOne = (name, filter) => col(name).findOne(filter);
  const findMany = (name, filter = {}) => col(name).find(filter).toArray();

  async function update(name, id, changes) {
    await col(name).updateOne({ _id: id }, { $set: changes });
    return col(name).findOne({ _id: id });
  }

  /**
   * Atomically records one failed PIN attempt, but only while the booking
   * remains Approved and the attempt limit has not already been reached.
   */
  async function incrementPinAttempts(id, maxAttempts) {
    const result = await col('bookings').updateOne(
      { _id: id, status: 'Approved', pinAttempts: { $lt: maxAttempts } },
      { $inc: { pinAttempts: 1 } },
    );
    const booking = await col('bookings').findOne({ _id: id });
    return { matched: result.matchedCount === 1, booking };
  }

  /**
   * Completes handover only if the PIN is correct and the booking is still
   * Approved and below the failed-attempt limit.
   */
  async function completeHandover(id, pin, changes, maxAttempts) {
    const result = await col('bookings').updateOne(
      {
        _id: id,
        status: 'Approved',
        pin,
        pinAttempts: { $lt: maxAttempts },
      },
      { $set: changes },
    );
    const booking = await col('bookings').findOne({ _id: id });
    return { matched: result.matchedCount === 1, booking };
  }

  const remove = (name, id) => col(name).deleteOne({ _id: id });

  return {
    insert, findOne, findMany, update,
    incrementPinAttempts, completeHandover, remove,
  };
}

module.exports = { createStore };
