export const notices = [
  { id: 1, cat: 'Exam', title: 'Lab exam schedule released', body: 'Practical exams begin this week. Carry your ID card and lab record file.', date: '15 Dec', pin: true },
  { id: 2, cat: 'Academic', title: 'Assignment 3 deadline extended', body: 'Submit on the portal by Friday, 5 PM. No further extension.', date: '14 Dec' },
  { id: 3, cat: 'Hostel', title: 'Sunday dinner at food court', body: 'Mess stays closed on Sunday night. Food court dinner coupons are valid.', date: '13 Dec' },
  { id: 4, cat: 'Placement', title: 'Campus drive registration open', body: 'Eligible final-year students must register before 20 Dec.', date: '12 Dec' },
]
export const events = [
  { id: 1, name: 'Tech Fest 2026', date: '2026-12-20', venue: 'Main Auditorium', seats: 120 },
  { id: 2, name: 'AI Workshop', date: '2026-12-22', venue: 'Seminar Hall 2', seats: 40 },
  { id: 3, name: 'Annual Sports Meet', date: '2027-01-05', venue: 'University Ground', seats: 300 },
]
export const attendance = [
  { s: 'Deep Learning', a: 34, t: 40 }, { s: 'Computer Vision', a: 28, t: 38 },
  { s: 'Cloud Computing', a: 30, t: 36 }, { s: 'Data Ethics', a: 22, t: 34 }, { s: 'AI Lab', a: 15, t: 16 },
]
export const fees = [
  { id: 1, name: 'Tuition Fee', amt: 45000, due: '30 Dec' },
  { id: 2, name: 'Hostel Fee', amt: 18000, due: '30 Dec' },
  { id: 3, name: 'Library Fine', amt: 150, due: '18 Dec' },
]
export const history = [{ name: 'Exam Fee', amt: 2500, date: '20 Nov', ref: 'RCPT-8H2K1' }]
export const report = [
  { s: 'Machine Learning', cr: 4, m: 84, g: 9 }, { s: 'Computer Networks', cr: 4, m: 76, g: 8 },
  { s: 'Database Systems', cr: 3, m: 91, g: 10 }, { s: 'Operating Systems', cr: 4, m: 68, g: 7 },
  { s: 'Python Lab', cr: 2, m: 88, g: 9 },
]
export const menu = {
  Breakfast: ['Luchi, aloo dum, tea', 30], Lunch: ['Rice, dal, fish curry, salad', 60],
  Snacks: ['Samosa, tea', 20], Dinner: ['Roti, paneer, dal, sweet', 55],
}
export const slots = ['9 AM - 12 PM', '12 PM - 3 PM', '3 PM - 6 PM']
export const seedNotes = [
  { id: 1, t: 'Attendance in Data Ethics is 65%, below the 75% minimum.', time: 'Today', read: false },
  { id: 2, t: 'Tuition and hostel fees are due on 30 Dec.', time: 'Today', read: false },
  { id: 3, t: 'New notice: Lab exam schedule released.', time: 'Yesterday', read: false },
]
