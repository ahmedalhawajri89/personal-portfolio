// Each product at work: the pages a client's staff would live in, not its
// front page. [page key, short name in Arabic, in English]. Used by the
// home hero's wall and by the laptop tour on each case study.
export const AT_WORK = {
  diwan: [['adm-dash', 'لوحة الإدارة', 'Admin overview'], ['adm-orders', 'الطلبات', 'Orders'], ['checkout', 'إتمام الشراء', 'Checkout'], ['adm-order', 'تفاصيل طلب', 'An order']],
  booking: [['board', 'لوحة اليوم', 'Today’s board'], ['calendar', 'التقويم', 'Calendar'], ['analytics', 'التحليلات', 'Analytics'], ['bookings', 'الحجوزات', 'Bookings'], ['customers', 'العملاء', 'Customers']],
  baydar: [['dashboard', 'لوحة المالك', 'Owner’s dashboard'], ['analytics', 'التحليلات', 'Analytics'], ['new-order', 'طلب جديد', 'New order'], ['cash', 'السيولة', 'Cash'], ['stock', 'المخزون', 'Stock']],
  takharruj: [['sup-plan', 'خطة المشروع', 'Project plan'], ['stu-dash', 'لوحة الطالب', 'Student board'], ['sup-project', 'متابعة المشرف', 'Supervisor view'], ['dash', 'لوحة الإدارة', 'Admin overview']],
  lamma: [['adm-dash', 'لوحة الإدارة', 'Admin overview'], ['adm-payments', 'المدفوعات', 'Payments'], ['adm-reports', 'التقارير', 'Reports'], ['adm-sponsorships', 'الكفالات', 'Sponsorships']],
};

// The same idea on a phone: pages that were captured at a phone's width.
export const MOBILE_WORK = {
  diwan: [['adm-dash', 'لوحة الإدارة', 'Admin overview'], ['checkout', 'إتمام الشراء', 'Checkout'], ['cart', 'السلة', 'Cart'], ['invoice', 'الفاتورة', 'Invoice']],
  booking: [['board', 'لوحة اليوم', 'Today’s board'], ['bookings', 'الحجوزات', 'Bookings'], ['book', 'الحجز', 'Booking']],
  // The dashboard is a step of its own further down the page, so it comes last.
  baydar: [['analytics', 'التحليلات', 'Analytics'], ['orders', 'الطلبات', 'Orders'], ['order', 'تفاصيل طلب', 'An order'], ['dashboard', 'لوحة المالك', 'Owner’s dashboard']],
  takharruj: [['stu-dash', 'لوحة الطالب', 'Student board'], ['sup-dash', 'لوحة المشرف', 'Supervisor board'], ['dash', 'لوحة الإدارة', 'Admin overview'], ['students', 'الطلاب', 'Students']],
  lamma: [['adm-dash', 'لوحة الإدارة', 'Admin overview'], ['adm-orphans', 'الأطفال', 'Children'], ['portal', 'بوابة الكافل', 'Sponsor portal']],
};
