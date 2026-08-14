// In-Memory Bookings Store
const BOOKINGS = [
  {
    id: 'bk_901',
    pg_id: 'pg-101',
    pg_name: 'Starlight Elite Co-Living & PG',
    user_id: 'usr_tenant_1',
    user_name: 'Alex Johnson',
    user_phone: '+91 98765 11111',
    sharing_type: 'Double',
    price_monthly: 8500,
    move_in_date: '2026-09-01',
    status: 'CONFIRMED', // PENDING, CONFIRMED, REJECTED
    created_at: '2026-08-10'
  }
];

function createBooking(req, res) {
  const { pgId, pgName, priceMonthly, sharingType, moveInDate } = req.body;
  if (!pgId || !pgName) {
    return res.status(400).json({ error: 'PG ID and PG Name are required' });
  }

  const newBooking = {
    id: `bk_${Date.now()}`,
    pg_id: pgId,
    pg_name: pgName,
    user_id: req.user?.id || 'usr_tenant_1',
    user_name: req.user?.name || 'Alex Johnson',
    user_phone: req.user?.phone || '+91 98765 11111',
    sharing_type: sharingType || 'Double',
    price_monthly: priceMonthly || 8500,
    move_in_date: moveInDate || '2026-09-01',
    status: 'PENDING',
    created_at: new Date().toISOString().split('T')[0]
  };

  BOOKINGS.unshift(newBooking);
  return res.status(201).json({ message: 'Booking request created successfully', booking: newBooking });
}

function getUserBookings(req, res) {
  const userId = req.user?.id || 'usr_tenant_1';
  const bookings = BOOKINGS.filter(b => b.user_id === userId);
  return res.json({ count: bookings.length, bookings });
}

function getOwnerBookings(req, res) {
  // Return all bookings for owner management view
  return res.json({ count: BOOKINGS.length, bookings: BOOKINGS });
}

function updateBookingStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body; // CONFIRMED, REJECTED
  
  const booking = BOOKINGS.find(b => b.id === id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  booking.status = status || booking.status;
  return res.json({ message: 'Booking status updated successfully', booking });
}

module.exports = { createBooking, getUserBookings, getOwnerBookings, updateBookingStatus, BOOKINGS };
