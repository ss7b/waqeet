import { useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowDownLeft,
  ArrowUpLeft,
  Bell,
  Building2,
  CalendarCheck2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  Flower2,
  Globe2,
  Heart,
  Leaf,
  LayoutDashboard,
  MapPin,
  Menu,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { faqItems, features, industries, navLinks } from './content';
import { whatsappUrl } from './config';

function WhatsAppIcon({ size = 19, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.46 0 .08 5.38.08 12c0 2.11.55 4.17 1.59 5.98L0 24l6.17-1.62A11.9 11.9 0 0 0 12.05 24C18.64 24 24 18.62 24 12c0-3.18-1.24-6.17-3.48-8.52ZM12.05 21.9a9.82 9.82 0 0 1-5.01-1.37l-.36-.21-3.66.96.98-3.57-.24-.37A9.83 9.83 0 0 1 2.18 12c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.85 6.97c0 5.44-4.42 9.87-9.85 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

const previewTabs = [
  { id: 'site', label: 'موقع المنشأة' },
  { id: 'booking', label: 'تجربة الحجز' },
  { id: 'dashboard', label: 'لوحة الإدارة' },
] as const;

type PreviewMode = (typeof previewTabs)[number]['id'];

function ContactLink({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={`button button--primary ${className}`} href={whatsappUrl} target="_blank" rel="noreferrer">
      <WhatsAppIcon size={19} />
      <span>{children}</span>
      <ArrowUpLeft aria-hidden="true" size={18} strokeWidth={1.8} />
    </a>
  );
}

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="وقيت، إلى أعلى الصفحة">
          <img src="/Brand.svg" alt="وقيت" />
        </a>

        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          {navLinks.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <ContactLink className="header-cta">اطلب عرض تجريبي</ContactLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        className={`mobile-nav${isMenuOpen ? ' mobile-nav--open' : ''}`}
        id="mobile-navigation"
        aria-label="التنقل على الجوال"
        hidden={!isMenuOpen}
      >
        {navLinks.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setIsMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <ContactLink>اطلب عرض تجريبي</ContactLink>
      </nav>
    </header>
  );
}

function DemoLabel() {
  return (
    <span className="demo-label">
      <span aria-hidden="true" />
      نموذج توضيحي · بيانات تجريبية
    </span>
  );
}

function SitePreview({ onBook }: { onBook: () => void }) {
  return (
    <div className="mock-browser" dir="rtl">
      <div className="mock-browser__bar" dir="ltr" aria-hidden="true">
        <span className="mock-browser__dots"><i /><i /><i /></span>
        <span className="mock-browser__address">nada-studio.example</span>
        <span className="mock-browser__menu">···</span>
      </div>

      <div className="sample-site">
        <div className="sample-site__nav">
          <div className="sample-site__brand">
            <span className="sample-site__mark" aria-hidden="true">ن</span>
            <span>استوديو ندى</span>
          </div>
          <span className="sample-site__nav-links">الخدمات&nbsp;&nbsp; عن الاستوديو</span>
          <button type="button" className="sample-site__nav-cta" onClick={onBook}>
            احجز موعدك
          </button>
        </div>

        <div className="sample-site__hero">
          <div className="sample-site__copy">
            <span className="sample-site__eyebrow">لحظتك تبدأ هنا</span>
            <h3>وقتٌ لك،<br />بإيقاعك.</h3>
            <p>خدمات عناية مختارة، في مساحة صُممت لتشبهك.</p>
            <button type="button" className="sample-site__book" onClick={onBook}>
              استعرض الخدمات
              <ArrowUpLeft aria-hidden="true" size={15} />
            </button>
          </div>
          <div className="sample-site__art" aria-hidden="true">
            <div className="sample-site__art-ring" />
            <div className="sample-site__art-block" />
            <span className="sample-site__art-caption">ندى · مساحة عناية</span>
          </div>
        </div>

        <div className="sample-site__services" aria-label="خدمات تجريبية">
          <span>استشارة أولى</span>
          <span>جلسة عناية</span>
          <span>متابعة</span>
        </div>
      </div>
    </div>
  );
}

function BookingPreview() {
  const demoCustomerName = 'ليان أحمد';
  const demoCustomerPhone = '0500000000';
  const [activeStep, setActiveStep] = useState(0);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState(demoCustomerName);
  const [customerPhone, setCustomerPhone] = useState(demoCustomerPhone);
  const [confirmed, setConfirmed] = useState(false);
  const steps = ['الخدمة', 'الموظف', 'الموعد', 'بياناتك', 'التأكيد'];
  const services = [
    { id: 'first-visit', name: 'استشارة أولى', duration: '30 دقيقة', price: '160 ر.س.', icon: Flower2 },
    { id: 'skin-care', name: 'جلسة عناية بالبشرة', duration: '45 دقيقة', price: '220 ر.س.', icon: Sparkles },
    { id: 'full-care', name: 'جلسة عناية متكاملة', duration: '60 دقيقة', price: '250 ر.س.', icon: Heart },
    { id: 'follow-up', name: 'متابعة العناية', duration: '20 دقيقة', price: '100 ر.س.', icon: Leaf },
  ];
  const staff = [
    { id: 'nada', name: 'ندى السالم', specialty: 'أخصائية عناية' },
    { id: 'sara', name: 'سارة الحربي', specialty: 'العناية بالبشرة' },
    { id: 'lina', name: 'لينا العتيبي', specialty: 'استشارات العناية' },
  ];
  const dates = [
    { id: '١٢ أكتوبر', day: 'الأحد' },
    { id: '١٣ أكتوبر', day: 'الإثنين' },
    { id: '١٤ أكتوبر', day: 'الثلاثاء' },
    { id: '١٥ أكتوبر', day: 'الأربعاء' },
  ];
  const timeSlots = {
    morning: ['٩:٠٠ ص', '١٠:٣٠ ص'],
    evening: ['٤:٣٠ م', '٥:٣٠ م'],
  };
  const chosenService = services.find((service) => service.id === selectedService);
  const chosenStaff = staff.find((member) => member.id === selectedStaff);

  function canContinue() {
    if (activeStep === 0) return Boolean(selectedService);
    if (activeStep === 1) return Boolean(selectedStaff);
    if (activeStep === 2) return Boolean(selectedDate && selectedSlot);
    if (activeStep === 3) return Boolean(customerName.trim() && customerPhone.trim());
    return true;
  }

  function moveForward() {
    if (!canContinue()) return;
    if (activeStep === steps.length - 1) {
      setConfirmed(true);
      return;
    }
    setActiveStep((step) => Math.min(step + 1, steps.length - 1));
  }

  function startAgain() {
    setActiveStep(0);
    setSelectedService(null);
    setSelectedStaff(null);
    setSelectedDate(null);
    setSelectedSlot(null);
    setCustomerName(demoCustomerName);
    setCustomerPhone(demoCustomerPhone);
    setConfirmed(false);
  }

  return (
    <div className="booking-preview" dir="rtl">
      <header className="booking-preview__top">
        <div className="booking-preview__heading">
          <h3>احجز موعدك بسهولة</h3>
          <p>اختر الخدمة والموعد المناسبين لك.</p>
        </div>
        <ol className="booking-preview__steps" aria-label="خطوات الحجز">
          {steps.map((step, index) => (
            <li
              className={`booking-preview__progress${index === activeStep ? ' is-active' : ''}${index < activeStep ? ' is-done' : ''}`}
              key={step}
              aria-current={index === activeStep ? 'step' : undefined}
            >
              <span className="booking-preview__dot">
                {index < activeStep ? <Check aria-hidden="true" size={13} /> : index + 1}
              </span>
              <span className="booking-preview__label">{step}</span>
            </li>
          ))}
        </ol>
      </header>

      <p className="booking-preview__announcement" aria-live="polite">الخطوة {activeStep + 1} من {steps.length}: {steps[activeStep]}</p>
      <div className="booking-preview__body">
        {activeStep === 0 ? (
          <section aria-labelledby="booking-step-title">
            <div className="booking-preview__section-heading">
              <h4 id="booking-step-title">اختر الخدمة</h4>
              <p>حدد الخدمة التي تحتاجها.</p>
            </div>
            <div className="booking-preview__service-grid">
              {services.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  className={`booking-preview__service${selectedService === service.id ? ' is-selected' : ''}`}
                  aria-pressed={selectedService === service.id}
                  onClick={() => {
                    setSelectedService(service.id);
                    setSelectedStaff(null);
                    setSelectedDate(null);
                    setSelectedSlot(null);
                    setConfirmed(false);
                  }}
                >
                  <span className="booking-preview__service-icon"><service.icon aria-hidden="true" size={17} /></span>
                  <span className="booking-preview__service-copy">
                    <strong>{service.name}</strong>
                    <small>{service.duration} · {service.price}</small>
                  </span>
                  {selectedService === service.id ? <Check className="booking-preview__service-check" aria-hidden="true" size={15} /> : null}
                </button>
              ))}
            </div>
          </section>
        ) : null}

        {activeStep === 1 ? (
          <section aria-labelledby="booking-step-title">
            <div className="booking-preview__section-heading">
              <h4 id="booking-step-title">اختر الموظف</h4>
              <p>حدد الشخص المناسب لموعدك.</p>
            </div>
            <div className="booking-preview__staff-list">
              {staff.map((member) => (
                <button
                  type="button"
                  key={member.id}
                  className={`booking-preview__staff${selectedStaff === member.id ? ' is-selected' : ''}`}
                  aria-pressed={selectedStaff === member.id}
                  onClick={() => {
                    setSelectedStaff(member.id);
                    setSelectedDate(null);
                    setSelectedSlot(null);
                    setConfirmed(false);
                  }}
                >
                  <span className="booking-preview__staff-avatar" aria-hidden="true">{member.name.slice(0, 1)}</span>
                  <span><strong>{member.name}</strong><small>{member.specialty}</small></span>
                  {selectedStaff === member.id ? <Check aria-hidden="true" size={16} /> : null}
                </button>
              ))}
            </div>
          </section>
        ) : null}

        {activeStep === 2 ? (
          <section aria-labelledby="booking-step-title">
            <div className="booking-preview__section-heading booking-preview__section-heading--row">
              <div><h4 id="booking-step-title">اختر الموعد</h4><p>الأوقات المتاحة · بيانات تجريبية</p></div>
              <CalendarDays aria-hidden="true" size={19} />
            </div>
            <div className="booking-preview__dates" aria-label="أيام متاحة تجريبية">
              {dates.map((date) => (
                <button
                  type="button"
                  key={date.id}
                  className={`booking-preview__date-chip${selectedDate === date.id ? ' is-selected' : ''}`}
                  aria-pressed={selectedDate === date.id}
                  onClick={() => {
                    setSelectedDate(date.id);
                    setSelectedSlot(null);
                    setConfirmed(false);
                  }}
                >
                  <span>{date.day}</span><strong>{date.id}</strong>
                </button>
              ))}
            </div>
            <div className="booking-preview__slot-groups">
              {Object.entries(timeSlots).map(([period, periodSlots]) => (
                <div className="booking-preview__slot-group" key={period}>
                  <div className="booking-preview__time-heading"><Clock3 aria-hidden="true" size={14} /><span>{period === 'morning' ? 'الفترة الصباحية' : 'الفترة المسائية'}</span></div>
                  <div className="booking-preview__slots" aria-label={`أوقات ${period === 'morning' ? 'صباحية' : 'مسائية'} تجريبية`}>
                    {periodSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`booking-preview__slot${selectedSlot === slot ? ' is-selected' : ''}`}
                        aria-pressed={selectedSlot === slot}
                        disabled={!selectedDate}
                        onClick={() => {
                          setSelectedSlot(slot);
                          setConfirmed(false);
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {!selectedDate ? <p className="booking-preview__hint">اختر يومًا لعرض الأوقات المتاحة.</p> : null}
          </section>
        ) : null}

        {activeStep === 3 ? (
          <section aria-labelledby="booking-step-title">
            <div className="booking-preview__section-heading">
              <h4 id="booking-step-title">بيانات التواصل</h4>
              <p>نستخدمها لتأكيد تفاصيل الموعد.</p>
            </div>
            <div className="booking-preview__fields">
              <label>الاسم الكامل<input type="text" autoComplete="name" value={customerName} onChange={(event) => { setCustomerName(event.target.value); setConfirmed(false); }} placeholder="اكتب اسمك" /></label>
              <label>رقم الجوال<input type="tel" dir="ltr" inputMode="tel" autoComplete="tel" value={customerPhone} onChange={(event) => { setCustomerPhone(event.target.value); setConfirmed(false); }} placeholder="05XXXXXXXX" /></label>
            </div>
          </section>
        ) : null}

        {activeStep === 4 ? (
          <section aria-labelledby="booking-step-title">
            <div className="booking-preview__section-heading">
              <h4 id="booking-step-title">راجع تفاصيل الحجز</h4>
              <p>تأكد من اختيارك قبل المتابعة.</p>
            </div>
            <dl className="booking-preview__summary">
              <div><dt>الخدمة</dt><dd>{chosenService?.name}</dd></div>
              <div><dt>الموظف</dt><dd>{chosenStaff?.name}</dd></div>
              <div><dt>الموعد</dt><dd>{selectedDate} · {selectedSlot}</dd></div>
              <div><dt>الاسم</dt><dd>{customerName}</dd></div>
              <div><dt>الجوال</dt><dd>{customerPhone}</dd></div>
            </dl>
            {confirmed ? (
              <p className="booking-preview__status booking-preview__status--success" role="status">
                <Check aria-hidden="true" size={15} /> تم تأكيد الموعد التجريبي للعرض فقط؛ لم يُرسل حجز فعلي.
              </p>
            ) : null}
          </section>
        ) : null}
      </div>

      <footer className="booking-preview__actions">
        {activeStep > 0 ? (
          <button className="booking-preview__back" type="button" onClick={() => setActiveStep((step) => Math.max(step - 1, 0))}>
            السابق
          </button>
        ) : <span className="booking-preview__demo-note">معاينة تفاعلية · لا ترسل حجزًا فعليًا</span>}
        {activeStep < steps.length - 1 ? (
          <button className="booking-preview__confirm" type="button" disabled={!canContinue()} onClick={moveForward}>
            متابعة
          </button>
        ) : confirmed ? (
          <button className="booking-preview__confirm" type="button" onClick={startAgain}>ابدأ حجزًا تجريبيًا جديدًا</button>
        ) : (
          <button className="booking-preview__confirm" type="button" disabled={!canContinue()} onClick={moveForward}>تأكيد الحجز التجريبي</button>
        )}
      </footer>
    </div>
  );
}

function DashboardPreview() {
  const sidebarItems = [
    { label: 'لوحة التحكم', icon: LayoutDashboard, active: false },
    { label: 'الحجوزات', icon: CalendarDays, active: true },
    { label: 'تقويمات التوفر', icon: CalendarCheck2, active: false },
    { label: 'استثناءات التقويم', icon: CalendarDays, active: false },
    { label: 'قواعد التقويم', icon: Clock3, active: false },
    { label: 'العملاء', icon: UsersRound, active: false },
    { label: 'الفروع', icon: MapPin, active: false },
    { label: 'الخدمات', icon: Building2, active: false },
    { label: 'الموظفون', icon: UsersRound, active: false },
  ];
  const weekdays = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const calendarDays = [
    { day: '28', muted: true }, { day: '29', muted: true }, { day: '30', muted: true },
    { day: '1' }, { day: '2', event: 'جلسة عناية', tone: 'mint' }, { day: '3', event: 'متابعة', tone: 'slate' }, { day: '4' },
    { day: '5' }, { day: '6', event: 'استشارة أولى', tone: 'slate' }, { day: '7' },
    { day: '8', event: 'جلسة عناية', tone: 'red' }, { day: '9', event: 'متابعة', tone: 'mint' }, { day: '10' }, { day: '11', event: 'جلسة', tone: 'mint' },
    { day: '12' }, { day: '13', event: 'استشارة', tone: 'mint' }, { day: '14' },
    { day: '15', event: 'جلسة عناية', tone: 'slate' }, { day: '16', event: 'متابعة', tone: 'mint' }, { day: '17', event: 'استشارة', tone: 'red' }, { day: '18' },
    { day: '19' }, { day: '20', event: 'جلسة عناية', tone: 'mint' }, { day: '21' },
    { day: '22', event: 'متابعة', tone: 'slate' }, { day: '23', event: 'استشارة أولى', tone: 'mint' }, { day: '24' }, { day: '25' },
    { day: '26' }, { day: '27', event: 'جلسة', tone: 'mint' }, { day: '28' },
    { day: '29', event: 'متابعة', tone: 'slate' }, { day: '30' }, { day: '31' }, { day: '1', muted: true },
  ];

  return (
    <div className="dashboard-preview" dir="rtl">
      <div className="dashboard-preview__topbar">
        <img src="/Brand.svg" alt="" className="dashboard-preview__logo" />
        <div className="dashboard-preview__account" aria-label="حساب تجريبي وإعدادات اللغة">
          <span className="dashboard-preview__language">العربية</span>
          <Bell aria-hidden="true" size={14} />
          <span className="dashboard-preview__user" aria-hidden="true">ن</span>
        </div>
      </div>
      <div className="dashboard-preview__body">
        <aside className="dashboard-preview__sidebar" aria-label="قائمة لوحة الإدارة التوضيحية">
          <div className="dashboard-preview__brand"><span aria-hidden="true">ن</span><b>استوديو ندى</b><ChevronDown aria-hidden="true" size={12} /></div>
          <nav>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <span
                className={item.active ? 'dashboard-preview__item is-active' : 'dashboard-preview__item'}
                key={item.label}
                aria-current={item.active ? 'page' : undefined}
              >
                <Icon aria-hidden="true" size={15} />
                {item.label}
              </span>
            );
          })}
          </nav>
        </aside>
        <section className="dashboard-preview__main" aria-label="تقويم الحجوزات التوضيحي">
          <div className="dashboard-preview__page-head">
            <div>
              <span className="dashboard-preview__location">استوديو ندى · الفرع الرئيسي</span>
              <h3>الحجوزات</h3>
            </div>
            <span className="dashboard-preview__new">حجز جديد</span>
          </div>
          <div className="dashboard-preview__filters" aria-label="مرشحات توضيحية">
            <span>جميع الفروع</span><span>جميع الخدمات</span><span>جميع الموظفين</span>
          </div>
          <div className="dashboard-preview__calendar-tools">
            <div className="dashboard-preview__views" aria-label="عرض الشهر محدد">
              <span aria-current="true">شهر</span><span>أسبوع</span><span>يوم</span><span>قائمة</span>
            </div>
            <div className="dashboard-preview__month-nav">
              <span className="dashboard-preview__today">اليوم</span>
              <span className="dashboard-preview__arrows" aria-hidden="true"><ChevronRight size={13} /><ChevronLeft size={13} /></span>
              <h4>ديسمبر 2026</h4>
            </div>
          </div>
          <div className="dashboard-preview__calendar" aria-label="تقويم ديسمبر 2026، بيانات تجريبية">
            {weekdays.map((day) => <span className="dashboard-preview__weekday" key={day}>{day}</span>)}
            {calendarDays.map((date, index) => (
              <div className={`dashboard-preview__date${date.muted ? ' is-muted' : ''}`} key={`${date.day}-${index}`}>
                <span className="dashboard-preview__date-number">{date.day}</span>
                {date.event ? <span className={`dashboard-preview__event dashboard-preview__event--${date.tone}`}>{date.event}</span> : null}
              </div>
            ))}
          </div>
          <span className="dashboard-preview__demo-note">مواعيد تجريبية للعرض</span>
        </section>
      </div>
    </div>
  );
}

function ProductShowcase() {
  const [activeMode, setActiveMode] = useState<PreviewMode>('dashboard');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const move = event.key === 'ArrowLeft' ? 1 : event.key === 'ArrowRight' ? -1 : 0;
    if (!move) return;

    event.preventDefault();
    const nextIndex = (index + move + previewTabs.length) % previewTabs.length;
    setActiveMode(previewTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="product-showcase">
      <div className="product-showcase__heading">
        <DemoLabel />
        <span className="product-showcase__brand">استوديو ندى</span>
      </div>
      <div className="product-tabs" role="tablist" aria-label="معاينة أجزاء وقيت">
        {previewTabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => { tabRefs.current[index] = node; }}
            type="button"
            role="tab"
            id={`preview-tab-${tab.id}`}
            aria-selected={activeMode === tab.id}
            aria-controls="preview-panel"
            tabIndex={activeMode === tab.id ? 0 : -1}
            className={activeMode === tab.id ? 'product-tabs__tab is-active' : 'product-tabs__tab'}
            onClick={() => setActiveMode(tab.id)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="product-showcase__panel" role="tabpanel" id="preview-panel" aria-labelledby={`preview-tab-${activeMode}`} tabIndex={0}>
        {activeMode === 'site' ? (
          <SitePreview onBook={() => setActiveMode('booking')} />
        ) : activeMode === 'booking' ? (
          <BookingPreview />
        ) : (
          <DashboardPreview />
        )}
      </div>
      <div className="product-showcase__footnote">
        <span aria-hidden="true" />
        تصور توضيحي لرحلة الموقع والحجز والإدارة
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow"><span aria-hidden="true" />حضور رقمي يحمل هوية منشأتك</p>
          <h1 id="hero-title">موقع منشأتك،<br />وحجوزاتها،<br /><span>بهويتها.</span></h1>
          <p className="hero__lead">
            موقع مستقل يحمل اسم منشأتك، وتجربة حجز لعملائك، ولوحة ترتب المواعيد والخدمات والفروع والفريق.
          </p>
          <div className="hero__actions">
            <ContactLink>اطلب عرض تجريبي</ContactLink>
            <a className="button button--text" href="#how-it-works">
              شاهد كيف يعمل
              <ArrowDownLeft aria-hidden="true" size={18} />
            </a>
          </div>
          <div className="hero__terms">
            <span className="hero__terms-dot" aria-hidden="true" />
            <span>بلا اشتراك شهري</span>
            <span className="hero__terms-divider" aria-hidden="true" />
            <span>قد تنطبق رسوم إعداد أو استضافة أو نطاق</span>
          </div>
        </div>
        <div className="hero__visual">
          <ProductShowcase />
          <div className="hero__visual-caption">
            <CircleCheck aria-hidden="true" size={18} />
            <span>من حضور منشأتك إلى إدارة موعدها</span>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#site" aria-label="انتقل إلى تفاصيل موقع المنشأة">
        <span>اكتشف وقيت</span>
        <ArrowDownLeft aria-hidden="true" size={15} />
      </a>
    </section>
  );
}

function ValueBand() {
  const items = [
    { title: 'موقع مستقل', text: 'يحمل اسم منشأتك وهويتها.' },
    { title: 'حجز إلكتروني', text: 'يختار منه العميل الخدمة والموعد.' },
    { title: 'إدارة موحدة', text: 'تتابع منها الحجوزات والفريق والفروع.' },
  ];

  return (
    <section className="value-band" aria-label="مكونات تجربة وقيت">
      <div className="container value-band__inner">
        {items.map((item) => (
          <div className="value-band__item" key={item.title}>
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="problem section-pad" aria-labelledby="problem-title">
      <div className="container problem__layout">
        <div className="problem__intro">
          <h2 id="problem-title">المحادثة للحوار.<br /><span>والحجز له مساره.</span></h2>
          <p>
            امنح العميل رابطًا واضحًا يرى فيه خدمات منشأتك ويختار موعده، ثم تابع تفاصيل الحجز من لوحة الإدارة بدل جمع كل خطوة يدويًا.
          </p>
          <a className="inline-link" href="#how-it-works">
            تعرّف على رحلة الحجز <ArrowUpLeft aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="problem__flow" aria-label="انتقال العميل من الموقع إلى إدارة الحجز">
          <div className="problem__flow-step">
            <span className="problem__flow-icon"><Globe2 aria-hidden="true" size={21} /></span>
            <div><small>واجهة منشأتك</small><strong>الخدمات والهوية</strong></div>
          </div>
          <div className="problem__flow-connector" aria-hidden="true"><span /></div>
          <div className="problem__flow-step">
            <span className="problem__flow-icon"><CalendarCheck2 aria-hidden="true" size={21} /></span>
            <div><small>الخطوة التالية</small><strong>اختيار موعد</strong></div>
          </div>
          <div className="problem__flow-connector" aria-hidden="true"><span /></div>
          <div className="problem__flow-step">
            <span className="problem__flow-icon"><LayoutDashboard aria-hidden="true" size={21} /></span>
            <div><small>في لوحة وقيت</small><strong>متابعة الحجز</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdentitySection() {
  return (
    <section className="identity section-pad" id="site" aria-labelledby="identity-title">
      <div className="container">
        <div className="identity__heading">
          <div>
            <h2 id="identity-title">قبل أن يحجز،<br />يتعرّف عليك.</h2>
          </div>
          <p>
            موقع مستقل يجعل منشأتك واضحة من أول زيارة: اسمها، خدماتها، وهويتها. ومن الصفحة نفسها يبدأ العميل رحلته نحو الحجز.
          </p>
        </div>
        <div className="identity__showcase">
          <div className="identity__demo-window">
            <DemoLabel />
            <SitePreview onBook={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} />
          </div>
          <aside className="identity__notes">
            <div className="identity__note identity__note--first">
              <span className="identity__note-index">أ</span>
              <div><h3>اسم منشأتك</h3><p>موقع مستقل يعرف العميل بمنشأتك.</p></div>
            </div>
            <div className="identity__note">
              <span className="identity__note-index">ب</span>
              <div><h3>خدماتك بوضوح</h3><p>عرض الخدمات يهيئ العميل لاختيار ما يناسبه.</p></div>
            </div>
            <div className="identity__note">
              <span className="identity__note-index">ج</span>
              <div><h3>حجز متصل بالتوفر</h3><p>تجربة الحجز جزء من حضور منشأتك على الإنترنت.</p></div>
            </div>
            <div className="identity__disclaimer">عينة تصميمية افتراضية لشرح الفكرة، وليست موقع عميل.</div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SubscriptionSection() {
  return (
    <section className="subscription section-pad" aria-labelledby="subscription-title">
      <div className="container subscription__layout">
        <div className="subscription__copy">
          <h2 id="subscription-title">بلا اشتراك شهري.</h2>
          <p>
            وقيت لا يضيف فاتورة اشتراك شهرية على منشأتك. وقد تنطبق رسوم إعداد أو استضافة أو نطاق؛ تواصل معنا لمعرفة الشروط.
          </p>
          <ContactLink>اطلب عرض تجريبي</ContactLink>
        </div>
        <div className="subscription__sheet" aria-label="ملخص سياسة الاشتراك">
          <div className="subscription__sheet-head">
            <span>رسوم وقيت</span>
            <span>ملخص</span>
          </div>
          <div className="subscription__line subscription__line--main">
            <span className="subscription__line-icon"><CalendarDays aria-hidden="true" size={19} /></span>
            <span><strong>اشتراك شهري</strong><small>رسوم شهرية متكررة لاشتراك وقيت</small></span>
            <b>لا يوجد</b>
          </div>
          <div className="subscription__sheet-divider" />
          <div className="subscription__line">
            <span className="subscription__line-icon subscription__line-icon--muted"><Building2 aria-hidden="true" size={18} /></span>
            <span><strong>إعداد أو استضافة أو نطاق</strong><small>قد تنطبق رسوم أخرى حسب الترتيب</small></span>
            <ArrowUpLeft aria-hidden="true" size={17} />
          </div>
          <div className="subscription__sheet-note">
            <CircleCheck aria-hidden="true" size={17} />
            <span>لا نعرض مبلغًا قبل تأكيد الشروط معك.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="features section-pad" id="features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-heading section-heading--wide">
          <h2 id="features-title">من أول موعد،<br />إلى صورة أوضح عن يومك.</h2>
          <p>الحجز ليس عنصرًا منفصلًا. نظّم ما يحتاجه عميلك وما يحتاجه فريقك في نظام واحد.</p>
        </div>

        <div className="features__layout">
          <article className="feature-calendar">
            <div className="feature-calendar__copy">
              <span className="feature-icon"><CalendarDays aria-hidden="true" size={21} /></span>
              <h3>كل المواعيد أمامك</h3>
              <p>راجع جدولك، صفِّ الحجوزات حسب الفرع أو الخدمة أو الموظف، وتابع حالة كل موعد.</p>
            </div>
            <div className="mini-calendar" aria-label="جزء توضيحي من تقويم الحجوزات">
              <div className="mini-calendar__head"><span>الأسبوع الحالي</span><span>بيانات تجريبية</span></div>
              <div className="mini-calendar__week" aria-hidden="true">
                <span>ح</span><span>ن</span><span className="is-today">ث</span><span>ر</span><span>خ</span>
              </div>
              <div className="mini-calendar__rows">
                <div><time>09:00</time><span className="mini-calendar__event mini-calendar__event--teal">استشارة أولى</span></div>
                <div><time>10:30</time><span className="mini-calendar__event mini-calendar__event--mint">جلسة عناية</span></div>
                <div><time>12:00</time><span className="mini-calendar__event mini-calendar__event--sand">موعد تجريبي</span></div>
              </div>
            </div>
          </article>

          <div className="features__list">
            {features.slice(1, 4).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article className="feature-row" key={feature.title}>
                  <span className="feature-row__index">{['أ', 'ب', 'ج'][index]}</span>
                  <span className="feature-icon feature-icon--small"><Icon aria-hidden="true" size={19} /></span>
                  <div><h3>{feature.title}</h3><p>{feature.description}</p></div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="features__bottom">
          {features.slice(4).map((feature) => {
            const Icon = feature.icon;
            return (
              <article className="feature-foot" key={feature.title}>
                <Icon aria-hidden="true" size={18} />
                <div><h3>{feature.title}</h3><p>{feature.description}</p></div>
              </article>
            );
          })}
          <div className="feature-foot feature-foot--notifications">
            <Bell aria-hidden="true" size={18} />
            <div><h3>تنبيهات بحسب القنوات المفعّلة</h3><p>تُضبط قنوات الإشعار وفق إعدادات المنشأة.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  const steps = [
    { title: 'عرّف بمنشأتك', text: 'جهّز موقعًا مستقلًا باسم منشأتك وهويتها.' },
    { title: 'رتّب الخدمات والتوفر', text: 'أضف الخدمات والفروع والموظفين وأوقات العمل.' },
    { title: 'استقبل الحجز', text: 'يختار العميل خدمته وموعده عبر موقع منشأتك.' },
    { title: 'تابع من لوحة واحدة', text: 'راجع الحجوزات وأدر تفاصيلها وتقاريرها.' },
  ];

  return (
    <section className="steps section-pad" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <div className="section-heading section-heading--steps">
          <h2 id="steps-title">رحلة حجز،<br />خطوة بعد خطوة.</h2>
          <p>تبدأ من موقع يحمل هوية منشأتك، وتنتهي عند فريق يعرف ما يحتاج إلى متابعة.</p>
        </div>
        <ol className="steps__list">
          {steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step__number">{index + 1}</span>
              {index < steps.length - 1 ? <span className="step__line" aria-hidden="true" /> : null}
              <div className="step__content"><h3>{step.title}</h3><p>{step.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="industries section-pad" id="industries" aria-labelledby="industries-title">
      <div className="container industries__layout">
        <div>
          <h2 id="industries-title">حيثما يبدأ العمل بموعد.</h2>
          <p>إدارة مرنة لأنشطة تقدم خدمة أو استشارة أو جلسة في وقت محدد.</p>
        </div>
        <ul className="industries__list">
          {industries.map((industry) => <li key={industry}>{industry}</li>)}
        </ul>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="faq section-pad" id="faq" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="faq__intro">
          <h2 id="faq-title">قبل أن تبدأ،<br />إليك ما تريد معرفته.</h2>
          <p>إذا كان لديك سؤال عن موقع منشأتك أو شروط الخدمة، تحدث معنا مباشرة.</p>
          <a className="inline-link" href={whatsappUrl} target="_blank" rel="noreferrer">
            اسأل عبر واتساب <ArrowUpLeft aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="faq__list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <ChevronDown aria-hidden="true" size={19} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container final-cta__inner">
        <div>
          <h2 id="final-cta-title">اجعل موقع منشأتك<br />بداية الحجز.</h2>
          <p>حضور رقمي بهويتك، وتجربة حجز لعملائك، وإدارة واحدة لمواعيدك — بلا اشتراك شهري.</p>
        </div>
        <ContactLink>اطلب عرض تجريبي</ContactLink>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <a className="brand brand--footer" href="#top" aria-label="وقيت، إلى أعلى الصفحة">
          <img src="/Brand.svg" alt="وقيت" />
        </a>
        <p>موقع مستقل بهوية منشأتك، وحجز إلكتروني، وإدارة مواعيد من مكان واحد.</p>
        <nav aria-label="روابط التذييل">
          {navLinks.slice(0, 3).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          <a href={whatsappUrl} target="_blank" rel="noreferrer">اطلب عرض تجريبي</a>
        </nav>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} وقيت</span>
        <a href="#top">العودة إلى الأعلى <ArrowUpLeft aria-hidden="true" size={15} /></a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueBand />
        <ProblemSection />
        <IdentitySection />
        <SubscriptionSection />
        <FeaturesSection />
        <StepsSection />
        <IndustriesSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <a className="floating-contact" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="اطلب عرض تجريبي">
        <WhatsAppIcon size={22} />
      </a>
    </>
  );
}
