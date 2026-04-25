// Booking System Enhancement - Git workflow demonstration
// Advanced booking features added in feature-booking-system branch

export const BOOKING_FEATURES = {
  slotGeneration: {
    algorithm: 'dynamic-hourly',
    conflictDetection: true,
    realTimeAvailability: true
  },
  validation: {
    dateRange: {
      min: 'today',
      max: '30-days-ahead'
    },
    timeSlots: {
      duration: 60, // minutes
      buffer: 15 // minutes between bookings
    }
  },
  notifications: {
    email: {
      confirmation: true,
      reminder: true,
      statusUpdate: true
    },
    sms: false // Future enhancement
  },
  cancellation: {
    allowed: true,
    deadline: '24-hours-before',
    refundPolicy: 'full-refund'
  },
  history: {
    tracking: true,
    statusUpdates: ['confirmed', 'in-progress', 'completed', 'cancelled']
  }
};

// Slot conflict detection algorithm
export function detectSlotConflict(newSlot, existingSlots) {
  return existingSlots.some(slot => 
    (newSlot.start < slot.end && newSlot.end > slot.start) ||
    (newSlot.start >= slot.start && newSlot.end <= slot.end)
  );
}

// Dynamic slot generation
export function generateHourlySlots(startTime, endTime) {
  const slots = [];
  let current = new Date(`1970-01-01T${startTime}Z`);
  const end = new Date(`1970-01-01T${endTime}Z`);
  
  while (current < end) {
    const next = new Date(current);
    next.setHours(current.getHours() + 1);
    
    slots.push({
      start: current.toISOString().substr(11, 8),
      end: next.toISOString().substr(11, 8),
      available: true
    });
    
    current = next;
  }
  
  return slots;
}
