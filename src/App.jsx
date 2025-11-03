import React, { useState, useEffect, useCallback } from 'react';

// --- SVG Icons (Self-Contained Replacements for external libraries) ---

const IconWrapper = ({ children, className = 'w-5 h-5', strokeWidth = "2" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

const LayoutDashboard = (props) => (
  <IconWrapper {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><path d="M9 3v18M3 9h18M3 15h18" /></IconWrapper>
);
const User = (props) => (
  <IconWrapper {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></IconWrapper>
);
const ClipboardList = (props) => (
  <IconWrapper {...props}><rect x="9" y="3" width="6" height="4" rx="1" /><path d="M21 10h-5c-.6 0-1 .4-1 1v10c0 .6.4 1 1 1h5c.6 0 1-.4 1-1V11c0-.6-.4-1-1-1z" /><line x1="16" y1="16" x2="20" y2="16" /><line x1="16" y1="12" x2="20" y2="12" /></IconWrapper>
);
const Users = (props) => (
  <IconWrapper {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></IconWrapper>
);
const QrCode = (props) => (
  <IconWrapper {...props}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></IconWrapper>
);
const LogOut = (props) => (
  <IconWrapper {...props}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></IconWrapper>
);
const Clock = (props) => (
  <IconWrapper {...props}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></IconWrapper>
);
const MapPin = (props) => (
  <IconWrapper {...props}><path d="M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0" /><path d="M12 21.7l-7.38-7.38c-3.79-3.79-3.79-9.94 0-13.73l.01-.01c1.85-1.85 4.31-2.88 6.91-2.88 2.6 0 5.06 1.03 6.91 2.88l.01-.01c3.79 3.79 3.79 9.94 0 13.73z" /></IconWrapper>
);
const ChevronLeft = (props) => (
  <IconWrapper {...props}><polyline points="15 18 9 12 15 6" /></IconWrapper>
);
const ChevronRight = (props) => (
  <IconWrapper {...props}><polyline points="9 18 15 12 9 6" /></IconWrapper>
);
const ChevronDown = (props) => (
  <IconWrapper {...props}><polyline points="6 9 12 15 18 9" /></IconWrapper>
);
const Search = (props) => (
  <IconWrapper {...props}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></IconWrapper>
);
const Speaker = (props) => (
  <IconWrapper {...props}><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><circle cx="12" cy="14" r="4" /></IconWrapper>
);
const AlertCircle = (props) => (
  <IconWrapper {...props}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></IconWrapper>
);
const ShieldCheck = (props) => (
  <IconWrapper {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="M9 12l2 2 4-4" /></IconWrapper>
);
const Edit2 = (props) => (
  <IconWrapper {...props}><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></IconWrapper>
);
const Mail = (props) => (
  <IconWrapper {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></IconWrapper>
);
const Phone = (props) => (
  <IconWrapper {...props}><path d="M22 16.92v3.08a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-8.63-3.07 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4 2h3.08a2 2 0 0 1 2 1.74c0 .54-.08 1.07-.24 1.58a15.48 15.48 0 0 0-1.86 5.86c0 1.99.36 3.93 1.09 5.7a14.56 14.56 0 0 0 5.7 5.7c1.77.73 3.71 1.09 5.7 1.09a15.48 15.48 0 0 0 5.86-1.86c.51-.16 1.04-.24 1.58-.24a2 2 0 0 1 1.74 2z" /></IconWrapper>
);
const HelpCircle = (props) => (
    <IconWrapper {...props}><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></IconWrapper>
);


// --- MOCK DATA ---
const MOCK_SCHEDULE = [
  { day: 'Monday', grade: 'Grade 5 - Section A', time: '6:30 AM - 7:30 AM', room: 'Room 301' },
  { day: 'Tuesday', grade: 'Grade 4 - Section B', time: '8:30 AM - 9:30 AM', room: 'Room 101' },
  { day: 'Wednesday', grade: 'Grade 3 - Section C', time: '9:30 AM - 10:30 AM', room: 'Room 203' },
  { day: 'Thursday', grade: 'Grade 2 - Section A', time: '11:30 AM - 12:00 PM', room: 'Room 201' },
  { day: 'Friday', grade: 'Grade 1 - Section A', time: '1:30 AM - 2:30 AM', room: 'Room 203' },
];

const MOCK_NOTIFICATIONS = [
  { role: 'ADMIN', time: '10:07 AM', text: 'The schedule of class Section B has been approved. Kindly re...' },
  { role: 'ADMIN', time: '8:42 AM', text: 'The schedule of class Section B has been approved. Kindly re...' },
  { role: 'REGISTRAR', time: '7:27 AM', text: 'The schedule of class Section B has been approved. Kindly re...' },
];

const MOCK_ANNOUNCEMENTS = [
  { title: 'Sports Day Announcement', date: 'May 12, 2025', text: 'The school\'s Annual Sports Day will be held on May 12, 2025.' },
  { title: 'Summer Break Start Date', date: 'May 25, 2025', text: 'Summer break begins on May 25, 2025. Have a wonderful summer!' },
  { title: 'Christmas Break Start Date', date: 'Oct 15, 2025', text: 'Christmas break begins on Oct 15, 2025. Have a wonderful holiday!' },
];

const MOCK_PROFILE_DATA = {
  fullName: 'Jhego Dacayo',
  employeeId: '852-963',
  sex: 'Male',
  dateOfBirth: 'January 20, 1965',
  phoneNumber: '+63 99-4856-9878',
  address: 'Sauyo, Quezon City Metro Manila',
  religion: 'Catholic',
  motherTongue: 'Tagalog',
  nationality: 'Filipino',
  weight: '82kg',
  height: '183cm',
};

// NEW MOCK DATA for Student Log Screen
const MOCK_STUDENT_LOG = [
    { id: 1, name: 'Anderson, Aaron', grade: 'Grade 3', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' }, // Placeholder for male avatar
    { id: 2, name: 'Alvarez, Abigail', grade: 'Grade 1', section: 'Section A', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/0F9IeNq.png' }, // Placeholder for female avatar
    { id: 3, name: 'Armstrong, Adam', grade: 'Grade 4', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' },
    { id: 4, name: 'Anderson, Aaron', grade: 'Grade 3', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' },
    { id: 5, name: 'Alvarez, Abigail', grade: 'Grade 1', section: 'Section A', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/0F9IeNq.png' },
    { id: 6, name: 'Armstrong, Adam', grade: 'Grade 4', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' },
    { id: 7, name: 'Anderson, Aaron', grade: 'Grade 3', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' },
    { id: 8, name: 'Alvarez, Abigail', grade: 'Grade 1', section: 'Section A', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/0F9IeNq.png' },
    { id: 9, name: 'Armstrong, Adam', grade: 'Grade 4', section: 'Section B', timeIn: '7:00 AM', timeOut: '12:00 PM', avatar: 'https://i.imgur.com/gK9J6t7.png' },
];


const NAV_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'My Profile', icon: User },
  { name: 'Student Log', icon: ClipboardList },
  { name: 'Student List', icon: Users },
  { name: 'QR Code Scanner', icon: QrCode },
];

// --- UTILITY COMPONENTS ---

const NavItem = ({ name, Icon, active, onClick }) => (
  <button
    className={`
      flex items-center p-3 my-2 mx-4 text-sm font-medium rounded-xl transition-all duration-200 w-full
      ${active
        ? 'bg-amber-300 text-stone-900 shadow-lg'
        : 'text-stone-300 hover:bg-stone-700 hover:text-white'
      }
    `}
    onClick={() => onClick(name)}
  >
    <Icon className="w-5 h-5 mr-3" />
    {name}
  </button>
);

// Refactored Card to accept and apply a className prop
const Card = ({ title, children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-xl p-6 ${className}`}>
    <h2 className="text-xl font-semibold text-stone-800 mb-4">{title}</h2>
    {children}
  </div>
);

// Profile Field Component for My Profile Screen (MODIFIED)
const ProfileField = ({ label, value, isLink = false }) => {
    // Mock component for the Philippine flag icon (based on the image)
    const PhilippineFlag = () => (
        <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center">
            {/* Using an emoji for the flag since we don't have the SVG for it */}
            <span role="img" aria-label="Philippine Flag">🇵🇭</span>
        </div>
    );

    if (isLink) {
        // RENDER: Complex Phone Input Look matching the uploaded image
        return (
            <div className="flex flex-col">
                <label className="text-xs font-semibold uppercase text-stone-500 mb-1">{label}</label>
                <div className="flex border border-stone-300 rounded-lg bg-white shadow-sm overflow-hidden">
                    
                    {/* Country Code/Flag Section (Left side) */}
                    <div className="flex items-center px-3 py-3 border-r border-stone-300 bg-white cursor-pointer hover:bg-stone-50 transition-colors">
                        <PhilippineFlag />
                        {/* ChevronLeft rotated 90 degrees to simulate a down arrow for the dropdown */}
                        <ChevronLeft className="w-3 h-3 text-stone-500 transform rotate-[-90deg] ml-1" />
                    </div>
                    
                    {/* Phone Number Value (Middle) */}
                    <div className="flex-1 px-3 py-3 flex items-center text-stone-800 font-medium">
                        {value}
                    </div>

                    {/* Help Icon (Right side) */}
                    <div className="px-3 py-3 flex items-center justify-center">
                        <HelpCircle className="w-5 h-5 text-stone-400" strokeWidth="1.5" />
                    </div>

                </div>
            </div>
        );
    }

    // RENDER: Standard Profile Field
    return (
        <div className="flex flex-col">
            <label className="text-xs font-semibold uppercase text-stone-500 mb-1">{label}</label>
            <div className="p-3 border border-stone-200 rounded-lg bg-stone-50">
                <span className="text-stone-800 font-medium">
                    {value}
                </span>
            </div>
        </div>
    );
};

// --- SCREEN COMPONENTS ---

const DashboardScreen = () => (
  <div className="grid grid-cols-12 gap-8">
    {/* 1. Duty Schedule */}
    <DutyScheduleWidget className="col-span-12 xl:col-span-4" /> 

    {/* 2. Right Hand Side Container (Calendar, Notifications, Announcements) */}
    <div className="col-span-12 xl:col-span-8 grid grid-cols-12 gap-10">
      
      {/* Row 1: Calendar and Notifications */}
      <CalendarWidget className="col-span-12 lg:col-span-5" /> 
      <NotificationsWidget className="col-span-12 lg:col-span-7" /> 
      
      {/* Row 2: Announcements */}
      <AnnouncementsWidget className="col-span-12" />
    </div>
  </div>
);

const ProfileScreen = () => (
  <div className="p-4 sm:p-0">
    <header className="flex justify-between items-start mb-8">
      <h1 className="text-4xl font-extrabold text-stone-900">My Profile</h1>
      <button className="flex items-center space-x-2 px-4 py-2 bg-amber-400 text-stone-900 font-semibold rounded-lg shadow-md hover:bg-amber-500 transition-colors">
        <Edit2 className="w-4 h-4" />
        <span>Edit Profile</span>
      </button>
    </header>

    <div className="bg-white rounded-2xl shadow-xl p-8 pt-4">
      {/* Profile Header Section */}
      <div className="relative pb-16">
        {/* Yellow Banner */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-amber-200 rounded-t-2xl"></div>

        {/* Profile Picture and Details */}
        <div className="relative z-10 flex items-end -mb-12">
          {/* Image Placeholder */}
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-stone-200">
            {/* Using an image placeholder style similar to the input image */}
            <div className="w-full h-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('https://imgur.com/a/GFsxMOX')` }}>
              <span className="text-stone-800 text-sm font-semibold"></span>
            </div>
          </div>

          <div className="ml-6">
            <h2 className="text-3xl font-bold text-stone-900">Hannibal Lecter</h2>
            <div className="flex items-center text-stone-600 text-sm mt-1">
              <Mail className="w-4 h-4 mr-1" />
              <span>guard.hannibal.lecter@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        {/* Row 1 */}
        <ProfileField label="Full Name" value={MOCK_PROFILE_DATA.fullName} />
        <ProfileField label="Employee ID" value={MOCK_PROFILE_DATA.employeeId} />

        {/* Row 2 */}
        <ProfileField label="Sex" value={MOCK_PROFILE_DATA.sex} />
        <ProfileField label="Date of Birth" value={MOCK_PROFILE_DATA.dateOfBirth} />

        {/* Row 3 - This now uses the new, complex style */}
        <ProfileField label="Phone Number" value={MOCK_PROFILE_DATA.phoneNumber} isLink={true} />
        <ProfileField label="Address" value={MOCK_PROFILE_DATA.address} />

        {/* Row 4 */}
        <ProfileField label="Religion" value={MOCK_PROFILE_DATA.religion} />
        <ProfileField label="Mother Tongue" value={MOCK_PROFILE_DATA.motherTongue} />

        {/* Row 5 (3 Columns, spans) */}
        <div className="grid grid-cols-3 gap-6 col-span-1 md:col-span-2">
          <ProfileField label="Nationality" value={MOCK_PROFILE_DATA.nationality} />
          <ProfileField label="Weight" value={MOCK_PROFILE_DATA.weight} />
          <ProfileField label="Height" value={MOCK_PROFILE_DATA.height} />
        </div>
      </div>
    </div>
  </div>
);

const StudentLogScreen = () => {
    // Note: The MOCK_STUDENT_LOG is structured to match the visual pattern in the image.

    return (
        <div className="p-4 sm:p-0">
            {/* Header and Date */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-5xl font-extrabold text-stone-900">Student Log</h1>
                <span className="text-sm font-medium text-stone-500 whitespace-nowrap">
                    Sep 13, 2025 - 12:00 AM
                </span>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex mb-8 w-full max-w-lg">
                <div className="relative flex items-center bg-white border border-stone-300 rounded-lg shadow-sm w-full">
                    {/* Filter Grade Dropdown */}
                    <button className="flex items-center px-4 py-3 text-stone-700 font-medium whitespace-nowrap focus:outline-none">
                        Filter Grade 
                        <ChevronDown className="w-4 h-4 ml-2 text-stone-500" />
                    </button>
                    {/* Separator for styling */}
                    <div className="h-full w-px bg-stone-300 mx-2"></div>
                    
                    {/* Search Input */}
                    <div className="flex items-center flex-1">
                        <Search className="w-5 h-5 ml-4 text-stone-400" />
                        <input 
                            type="text"
                            placeholder="Search"
                            className="flex-1 p-3 text-stone-800 placeholder-stone-400 focus:outline-none rounded-r-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Student Log Table Container */}
            <div className="bg-white rounded-2xl shadow-xl overflow-x-auto">
                {/* Table Header Row (Yellow Background) */}
                <div className="grid grid-cols-5 text-left font-bold text-stone-900 bg-amber-300 p-4 rounded-t-2xl min-w-[500px]">
                    <div className="col-span-2">Student Name</div>
                    <div className="col-span-1">Grade</div>
                    <div className="col-span-1 text-center">Time In</div>
                    <div className="col-span-1 text-center">Time Out</div>
                </div>
                
                {/* Data Rows */}
                {MOCK_STUDENT_LOG.map((student, index) => (
                    <div 
                        key={student.id} 
                        className={`grid grid-cols-5 items-center p-4 border-b border-stone-200 last:border-b-0 min-w-[500px]
                                    ${index % 2 === 1 ? 'bg-white' : 'bg-stone-50'} hover:bg-amber-50 transition-colors`}
                    >
                        
                        <div className="col-span-2 flex items-center space-x-3">
                            <span className="text-sm text-stone-500 w-4 text-right">{index + 1}</span>
                            {/* Avatar Placeholder */}
                            <div className="w-8 h-8 rounded-full overflow-hidden bg-stone-200 border-2 border-white shadow">
                                <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-medium text-stone-800 whitespace-nowrap">{student.name}</span>
                        </div>
                        
                        <div className="col-span-1 text-sm text-stone-700 font-medium whitespace-nowrap">
                            {`${student.grade} / ${student.section.replace('Section ', '')}`}
                        </div>
                        
                        <div className="col-span-1 text-sm text-stone-700 text-center">{student.timeIn}</div>
                        <div className="col-span-1 text-sm text-stone-700 text-center">{student.timeOut}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- WIDGET COMPONENTS (Unchanged - for Dashboard) ---

// Duty Schedule Widget
const DutyScheduleWidget = ({ className = '' }) => (
  <Card title="Duty Schedule" className={className}>
    <div className="space-y-4">
      {MOCK_SCHEDULE.map((item, index) => (
        <div key={index} className="flex flex-col sm:flex-row justify-between border-b pb-4 last:border-b-0 last:pb-0">
          <div className="flex flex-col">
            <p className="text-lg font-bold text-stone-800">{item.day}</p>
            <p className="text-sm text-stone-500">{item.grade}</p>
            </div>
          <div className="flex flex-col items-start sm:items-end mt-2 sm:mt-0">
            <div className="flex items-center text-sm text-stone-700 font-medium">
              <Clock className="w-4 h-4 mr-1 text-amber-500" />
              <span className="font-semibold text-stone-800">{item.time}</span>
            </div>
            <div className="flex items-center text-sm text-stone-500">
              <MapPin className="w-4 h-4 mr-1 text-red-500" />
              {item.room}
            </div>
          </div>
        </div>
      ))}
      </div>
  </Card>
);

// --- UTILITY FUNCTION FOR CALENDAR LOGIC (Unchanged - for Dashboard) ---

/**
 * Generates an array of days for a given month and year.
 * @param {number} year - The year (e.g., 2025)
 * @param {number} month - The month (0 for January, 11 for December)
 * @returns {Array<number|string>} Array of day numbers or empty strings.
 */
const getCalendarDays = (year, month) => {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const numDays = lastDayOfMonth.getDate();

  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const startDay = firstDayOfMonth.getDay();

  const days = [];

  // Add preceding empty days for alignment
  for (let i = 0; i < startDay; i++) {
    days.push('');
  }

  // Add the actual days of the month
  for (let i = 1; i <= numDays; i++) {
    days.push(i);
  }

  // Pad the end to ensure the grid always has a full number of cells (up to 42)
  const totalCells = 42;
  while (days.length < totalCells) {
    days.push('');
  }
  
  // Truncate to the minimum required cells (up to 6 weeks)
  const lastDateIndex = days.slice(0, 35).lastIndexOf(numDays);
  if (lastDateIndex >= 28 && lastDateIndex < 35) {
      // If the last day is in the 5th row, only display 5 rows (35 cells)
      return days.slice(0, 35); 
  } else {
      // Otherwise display 6 rows (42 cells)
      return days.slice(0, 42);
  }
};


// Calendar Widget (Unchanged - for Dashboard)
const CalendarWidget = ({ className = '' }) => {
  // State for the currently displayed date (used to determine month/year)
  const [currentDate, setCurrentDate] = useState(new Date());

  // State for the calendar grid data
  const [calendarDays, setCalendarDays] = useState([]);

  // Constants derived from state
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth(); // 0-indexed (0=Jan)
  const today = new Date().getDate(); // Today's date number
  const todayMonth = new Date().getMonth();
  const todayYear = new Date().getFullYear();

  // Update calendar days whenever the month/year changes
  useEffect(() => {
    setCalendarDays(getCalendarDays(currentYear, currentMonth));
  }, [currentYear, currentMonth]);

  // Handler for month navigation
  const navigateMonth = useCallback((direction) => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate.getTime());
      // setMonth handles year rollovers correctly (e.g., month 0 - 1 = month 11 of prev year)
      newDate.setMonth(prevDate.getMonth() + direction);
      return newDate;
    });
  }, []);

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const displayTitle = `${monthName} ${currentYear}`;

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  return (
    <Card title={displayTitle} className={className}>
      {/* Month Navigation Header */}
      <div className="flex justify-between items-center mb-4 text-stone-600">
        <ChevronLeft 
          className="w-7 h-7 p-1 cursor-pointer hover:text-stone-800 rounded-full hover:bg-stone-100" 
          onClick={() => navigateMonth(-1)} // PREVIOUS MONTH
        />
        <span className="font-semibold text-lg text-stone-800">{displayTitle}</span>
        <ChevronRight 
          className="w-7 h-7 p-1 cursor-pointer hover:text-stone-800 rounded-full hover:bg-stone-100" 
          onClick={() => navigateMonth(1)} // NEXT MONTH
        />
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {/* Day of Week Headers */}
        {daysOfWeek.map(day => (
          <div key={day} className="font-bold text-stone-500 text-xs">{day}</div>
        ))}

        {/* Calendar Days */}
        {calendarDays.map((date, index) => {
          // Check if this date is today's date in the current view's month/year
          const isToday = (date === today && currentMonth === todayMonth && currentYear === todayYear);
          
          return (
            <div
              key={index}
              className={`
                p-2 rounded-lg font-medium transition-colors select-none
                ${date 
                  ? 'cursor-pointer' // Only dates are interactive
                  : 'pointer-events-none' // Empty cells are not interactive
                }
                ${isToday 
                  ? 'bg-amber-400 text-white shadow-md' 
                  : date
                    ? 'text-stone-700 hover:bg-stone-100' 
                    : 'text-stone-300' // Empty day styling
                }
              `}
            >
              {date}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

const NotificationItem = ({ role, time, text }) => {
  const Icon = role === 'ADMIN' ? ShieldCheck : AlertCircle;
  const color = role === 'ADMIN' ? 'text-green-500 bg-green-50' : 'text-blue-500 bg-blue-50';

  return (
    <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-stone-50 transition-colors">
      <div className={`p-2 rounded-full ${color}`}>
        <Icon className="w-5 h-5" />
        </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <p className="font-bold text-sm uppercase text-stone-800">{role}</p>
          <p className="text-xs text-stone-500">{time}</p>
        </div>
        <p className="text-xs text-stone-600 line-clamp-2">{text}</p>
      </div>
    </div>
  );
};

// Notifications Widget
const NotificationsWidget = ({ className = '' }) => (
  <Card title="Notifications" className={className}>
    <div className="flex justify-end text-sm mb-4">
        <a href="#" className="text-amber-600 hover:text-amber-700 font-medium">View all</a>
    </div>
    <div className="space-y-2">
      {MOCK_NOTIFICATIONS.map((item, index) => (
        <NotificationItem key={index} {...item} />
      ))}
    </div>
  </Card>
);

const AnnouncementItem = ({ title, date, text }) => (
    <div className="flex items-start space-x-3 p-4 bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      <div className="p-2 rounded-full bg-amber-100 text-amber-600">
        <Speaker className="w-5 h-5" />
        <span className="sr-only">Announcement Icon</span>
      </div>
      <div className="flex-1">
        <p className="font-semibold text-base text-stone-800 mb-1">{title}</p>
        <p className="text-xs text-stone-500 mb-1">{date}</p>
        <p className="text-sm text-stone-600 line-clamp-2">{text}</p>
      </div>
    </div>
);

// Announcements Widget
const AnnouncementsWidget = ({ className = '' }) => (
    <div className={`p-6 bg-white rounded-2xl shadow-xl ${className}`}>
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-stone-800">Announcements</h2>
          <a href="#" className="text-amber-600 hover:text-amber-700 text-sm font-medium">View all</a>
      </div>
      <div className="space-y-4">
          {MOCK_ANNOUNCEMENTS.map((item, index) => (
              <AnnouncementItem key={index} {...item} />
          ))}
      </div>
    </div>
);


// --- MAIN APP COMPONENT ---

const App = () => {
  const [activeTab, setActiveTab] = useState('Student Log'); // Default to 'Student Log'
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <>
            {/* Main Content Header (For Dashboard context) */}
            <header className="bg-amber-200/50 p-6 rounded-2xl flex justify-between items-center mb-10 shadow-inner">
              <div>
                <h1 className="text-3xl font-extrabold text-stone-900">Welcome back,</h1>
                <h2 className="text-2xl font-semibold text-stone-800">Hannibal Lecter!</h2>
              </div>
              <div className='hidden sm:block'>
                {/* Logo in the header */}
                <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center border-2 border-stone-800 shadow-md">
                  <span className="text-sm font-black text-stone-800 p-1 text-center">LOGO</span>
                </div>
              </div>
            </header>
            <DashboardScreen />
          </>
        );
      case 'My Profile':
        return <ProfileScreen />;
      case 'Student Log':
        return <StudentLogScreen />;
      default:
        return (
          <div className="text-center p-20 text-stone-500">
            <h1 className="text-2xl font-bold">Content for "{activeTab}" is not yet implemented.</h1>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Mobile Menu Toggle (Hamburger) */}
      <button
        className="lg:hidden absolute top-4 left-4 z-50 p-2 rounded-lg bg-stone-800 text-white"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>

      {/* Sidebar - Fixed on desktop, Toggled on mobile */}
      <div className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
        w-64 lg:w-64 h-250 bg-stone-800 shadow-2xl p-5 flex flex-col z-40 rounded-r-3xl
      `}>
        {/* Header/Logo Section */}
        <div className="flex flex-col items-center py-6">
          {/* Logo Placeholder - Using the same visual style from the image */}
          <div className="w-24 h-24 rounded-full bg-yellow-400 flex items-center justify-center border-2 border-amber-300 overflow-hidden shadow-inner">
            <span className="text-xl font-black text-stone-800 p-1 text-center">LOGO</span>
          </div>
          <h1 className="text-xl font-bold text-white mt-3 text-center">GYMNAZO CHRISTIAN ACADEMY</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-8 space-y-2 ">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.name}
              name={item.name}
              Icon={item.icon}
              active={activeTab === item.name}
              onClick={setActiveTab}
            />
          ))}
        </nav>

        {/* Logout */}
        <div className="py-4 border-t border-stone-700">
          <button
            className="flex items-center p-3 mx-4 text-sm font-medium rounded-xl text-red-400 hover:bg-stone-700 hover:text-red-300 transition-colors w-full"
            onClick={() => console.log('Logging out...')}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 bg-amber-50 rounded-l-3xl overflow-y-auto"> 
        {renderContent()}
      </main>
    </div>
  );
};

export default App;