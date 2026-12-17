"use strict";

// F5 PIN Handover (owner: Malik Sari)
const express = require("express");
const {
  badRequest,
  forbidden,
  notFound,
  conflict,
  locked,
  asyncHandler,
} = require("../utils/errors");

const MAX_ATTEMPTS = 3;
const PIN = /^\d{4}$/;

async function processWrongPin(store, booking) {
  const result = await store.incrementPinAttempts(booking._id, MAX_ATTEMPTS);

  if (!result.booking) throw notFound("Booking not found");
  if (result.booking.status !== "Approved") {
    throw conflict(`Booking is ${result.booking.status}`);
  }
  if (!result.matched || result.booking.pinAttempts >= MAX_ATTEMPTS) {
    throw locked("Handover locked after 3 wrong PINs");
  }

  throw badRequest("Wrong PIN", {
    attemptsLeft: MAX_ATTEMPTS - result.booking.pinAttempts,
  });
}

function throwHandoverFailure(booking) {
  if (booking.status !== "Approved") {
    throw conflict(`Booking is ${booking.status}`);
  }
  if (booking.pinAttempts >= MAX_ATTEMPTS) {
    throw locked("Handover locked after 3 wrong PINs");
  }
  throw conflict("Handover could not be completed");
}

async function processCorrectPin(store, booking, pin, res) {
  const result = await store.completeHandover(
    booking._id,
    pin,
    {
      status: "CheckedOut",
      checkedOutAt: new Date().toISOString(),
    },
    MAX_ATTEMPTS,
  );

  if (!result.booking) throw notFound("Booking not found");
  if (!result.matched) throwHandoverFailure(result.booking);

  res.json({ id: result.booking._id, status: result.booking.status });
}

/** QO-03 / QR-05: exact 4-digit match; locks on the 3rd wrong PIN. */
function handoverRouter(store) {
  const router = express.Router();

  router.post(
    "/:id/handover",
    asyncHandler(async (req, res) => {
      const booking = await store.findOne("bookings", { _id: req.params.id });

      if (!booking) throw notFound("Booking not found");
      if (booking.ownerId !== req.user._id) {
        throw forbidden("Only the owner confirms handover");
      }
      if (booking.pinAttempts >= MAX_ATTEMPTS) {
        throw locked("Handover locked after 3 wrong PINs");
      }
      if (booking.status !== "Approved") {
        throw conflict(`Booking is ${booking.status}`);
      }
      if (typeof req.body.pin !== "string" || !PIN.test(req.body.pin)) {
        throw badRequest("PIN must be 4 digits");
      }

      if (req.body.pin !== booking.pin) {
        await processWrongPin(store, booking);
        return;
      }

      await processCorrectPin(store, booking, req.body.pin, res);
    }),
  );

  return router;
}

module.exports = { handoverRouter, MAX_ATTEMPTS };
