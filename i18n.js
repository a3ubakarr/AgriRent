/* AgriRent — English / Urdu language support
   Dictionary keys are the original English UI strings. The page is translated
   in place, so the English text in app.js stays as the source of truth. */

const I18N_KEY = "agrirent_lang";
let lang = (() => { try { return localStorage.getItem(I18N_KEY) === "ur" ? "ur" : "en"; } catch { return "en"; } })();

const I18N_UR = {
  /* ---------- Page / login ---------- */
  "AgriRent | Farm Equipment Marketplace": "AgriRent | زرعی مشینری مارکیٹ پلیس",
  "SMART AGRICULTURE RENTAL": "جدید زرعی کرایہ داری",
  "Better farming": "بہتر کاشتکاری",
  "starts with the": "کا آغاز",
  "right equipment.": "درست مشینری سے ہوتا ہے۔",
  "Find, rent and share agricultural machines with ease.": "زرعی مشینری آسانی سے تلاش کریں، کرایہ پر لیں اور شیئر کریں۔",
  "Easy rentals": "آسان کرایہ داری",
  "Trusted owners": "قابلِ اعتماد مالکان",
  "Clear agreements": "واضح معاہدے",
  "WELCOME TO AGRIRENT": "AgriRent میں خوش آمدید",
  "Sign in to continue": "جاری رکھنے کے لیے سائن اِن کریں",
  "Choose your account type and enter your login details.": "اپنے اکاؤنٹ کی قسم منتخب کریں اور لاگ اِن کی تفصیلات درج کریں۔",
  "User Login": "یوزر لاگ اِن",
  "Rent or list equipment": "مشینری کرایہ پر لیں یا پیش کریں",
  "Admin Login": "ایڈمن لاگ اِن",
  "Manage the platform": "پلیٹ فارم کا نظم کریں",
  "Username": "صارف نام",
  "Password": "پاس ورڈ",
  "Login to AgriRent": "AgriRent میں لاگ اِن کریں",
  "Sample login accounts": "نمونہ لاگ اِن اکاؤنٹس",
  "User:": "یوزر:",
  "Admin:": "ایڈمن:",
  "AgriRent · Rent • Farm • Grow": "AgriRent · کرایہ • کاشت • ترقی",
  "Incorrect username or password for this account type.": "اس اکاؤنٹ کی قسم کے لیے صارف نام یا پاس ورڈ غلط ہے۔",

  /* ---------- Sidebar / top bar ---------- */
  "Farm equipment marketplace": "زرعی مشینری مارکیٹ پلیس",
  "MARKETPLACE": "مارکیٹ پلیس",
  "ADMIN PANEL": "ایڈمن پینل",
  "Account active": "اکاؤنٹ فعال",
  "Log out": "لاگ آؤٹ",
  "Simple equipment rental for better farming.": "بہتر کاشتکاری کے لیے آسان مشینری کرایہ داری۔",
  "Home": "ہوم",
  "Browse equipment": "مشینری تلاش کریں",
  "My bookings": "میری بکنگز",
  "My listings": "میری فہرستیں",
  "Rental requests": "کرایہ کی درخواستیں",
  "My profile": "میری پروفائل",
  "Overview": "جائزہ",
  "All bookings": "تمام بکنگز",
  "Payments": "ادائیگیاں",
  "Equipment listings": "مشینری کی فہرستیں",
  "Complaints": "شکایات",
  "Users": "صارفین",
  "Platform settings": "پلیٹ فارم سیٹنگز",
  "Find farm equipment": "زرعی مشینری تلاش کریں",
  "My equipment listings": "میری مشینری کی فہرستیں",
  "Admin overview": "ایڈمن جائزہ",

  /* ---------- Home ---------- */
  "Find the right machine for your farm.": "اپنے کھیت کے لیے درست مشین تلاش کریں۔",
  "Browse agricultural equipment near you. Compare rental prices and send a booking request to equipment owners.": "اپنے قریب زرعی مشینری دیکھیں۔ کرایے کی قیمتوں کا موازنہ کریں اور مشینری کے مالکان کو بکنگ کی درخواست بھیجیں۔",
  "Search tractor, harvester, rotavator...": "ٹریکٹر، ہارویسٹر، روٹاویٹر تلاش کریں...",
  "Search equipment": "مشینری تلاش کریں",
  "Browse by category": "زمرے کے مطابق دیکھیں",
  "Find equipment for every farming job.": "ہر زرعی کام کے لیے مشینری تلاش کریں۔",
  "Popular equipment": "مقبول مشینری",
  "Available machines from local owners.": "مقامی مالکان کی دستیاب مشینیں۔",
  "View all equipment": "تمام مشینری دیکھیں",
  "No equipment available right now.": "اس وقت کوئی مشینری دستیاب نہیں ہے۔",
  "Are you an equipment owner? Choose “Rent out equipment” from the menu to list your machine and receive booking requests.": "کیا آپ مشینری کے مالک ہیں؟ اپنی مشین کی فہرست بنانے اور بکنگ کی درخواستیں وصول کرنے کے لیے مینو سے “مشینری کرایہ پر دیں” منتخب کریں۔",

  /* ---------- Categories ---------- */
  "All": "تمام",
  "Tractors": "ٹریکٹرز",
  "Harvesters": "ہارویسٹرز",
  "Cultivators": "کلٹیویٹرز",
  "Seeders": "سیڈرز",
  "Irrigation": "آبپاشی",
  "Other": "دیگر",

  /* ---------- Machine cards ---------- */
  "Available": "دستیاب",
  "Paused": "روکی گئی",
  "View details": "تفصیلات دیکھیں",
  "Rent now": "ابھی کرایہ پر لیں",
  "/ day": "/ دن",
  "/ hour": "/ گھنٹہ",
  "/ acre": "/ ایکڑ",

  /* ---------- Browse ---------- */
  "Browse agricultural equipment": "زرعی مشینری دیکھیں",
  "Search machines, compare rental rates and contact equipment owners.": "مشینیں تلاش کریں، کرایے کے نرخوں کا موازنہ کریں اور مالکان سے رابطہ کریں۔",
  "Search equipment or location": "مشینری یا مقام تلاش کریں",
  "Category": "زمرہ",
  "Tractor, Lahore, harvester...": "ٹریکٹر، لاہور، ہارویسٹر...",
  "No matching equipment found.": "کوئی مماثل مشینری نہیں ملی۔",

  /* ---------- My listings ---------- */
  "Add your equipment and manage the machines you offer for rent.": "اپنی مشینری شامل کریں اور کرایے کے لیے پیش کی گئی مشینیں سنبھالیں۔",
  "List new equipment": "نئی مشینری کی فہرست بنائیں",
  "Equipment name": "مشینری کا نام",
  "e.g. Massey Ferguson Tractor": "مثلاً میسی فرگوسن ٹریکٹر",
  "Location": "مقام",
  "City, Province": "شہر، صوبہ",
  "Rental price (Rs.)": "کرایہ (روپے)",
  "Price unit": "قیمت کی اکائی",
  "Per day": "فی دن",
  "Per hour": "فی گھنٹہ",
  "Per acre": "فی ایکڑ",
  "Contact number": "رابطہ نمبر",
  "Description": "تفصیل",
  "Machine condition, operator or delivery details": "مشین کی حالت، آپریٹر یا ڈیلیوری کی تفصیلات",
  "Machine icon": "مشین کا آئیکن",
  "Equipment photo": "مشینری کی تصویر",
  "Publish listing": "فہرست شائع کریں",
  "Pause listing": "فہرست روکیں",
  "Activate listing": "فہرست فعال کریں",
  "Remove": "ہٹائیں",
  "You have not listed any equipment yet.": "آپ نے ابھی تک کوئی مشینری درج نہیں کی۔",

  /* ---------- Bookings ---------- */
  "Track your rental requests, booking status and contract details.": "اپنی کرایہ کی درخواستیں، بکنگ کی حالت اور معاہدے کی تفصیلات دیکھیں۔",
  "Review requests from farmers and accept or reject them.": "کسانوں کی درخواستوں کا جائزہ لیں اور انہیں قبول یا مسترد کریں۔",
  "Booking": "بکنگ",
  "Farmer": "کسان",
  "Owner": "مالک",
  "Equipment": "مشینری",
  "Dates": "تاریخیں",
  "Total": "کل رقم",
  "Status": "حالت",
  "Action": "کارروائی",
  "Platform fee": "پلیٹ فارم فیس",
  "Payment": "ادائیگی",
  "Rate": "نرخ",
  "Report": "رپورٹ",
  "User": "صارف",
  "Details": "تفصیلات",
  "Account type": "اکاؤنٹ کی قسم",
  "Activity": "سرگرمی",
  "Contract": "معاہدہ",
  "Accept": "قبول کریں",
  "Reject": "مسترد کریں",
  "Pending": "زیر التواء",
  "Accepted": "قبول شدہ",
  "Rejected": "مسترد",
  "Completed": "مکمل",
  "Cancelled": "منسوخ",
  "Paid": "ادا شدہ",
  "Open": "کھلی",
  "Resolved": "حل شدہ",
  "No rental requests yet.": "ابھی تک کوئی کرایہ کی درخواست نہیں۔",
  "No bookings yet.": "ابھی تک کوئی بکنگ نہیں۔",

  /* ---------- Profile ---------- */
  "Choose how you want to use AgriRent. You can rent equipment or list your own machines.": "منتخب کریں کہ آپ AgriRent کو کیسے استعمال کرنا چاہتے ہیں۔ آپ مشینری کرایہ پر لے سکتے ہیں یا اپنی مشینیں پیش کر سکتے ہیں۔",
  "Display name": "ظاہر ہونے والا نام",
  "Choose your activity": "اپنی سرگرمی منتخب کریں",
  "Rent equipment": "مشینری کرایہ پر لیں",
  "Find machines and send rental requests.": "مشینیں تلاش کریں اور کرایہ کی درخواستیں بھیجیں۔",
  "Rent out equipment": "مشینری کرایہ پر دیں",
  "List your machines and manage requests.": "اپنی مشینیں درج کریں اور درخواستیں سنبھالیں۔",
  "You can use both options with the same account. Your selected activity controls the main shortcuts.": "آپ ایک ہی اکاؤنٹ سے دونوں آپشنز استعمال کر سکتے ہیں۔ آپ کی منتخب کردہ سرگرمی مرکزی شارٹ کٹس طے کرتی ہے۔",

  /* ---------- Admin ---------- */
  "Administrator view": "ایڈمنسٹریٹر ویو",
  "manage marketplace activity, booking requests, payments and user complaints.": "مارکیٹ کی سرگرمی، بکنگ کی درخواستوں، ادائیگیوں اور صارفین کی شکایات کا نظم کریں۔",
  "Total bookings": "کل بکنگز",
  "Pending requests": "زیر التواء درخواستیں",
  "Successful bookings": "کامیاب بکنگز",
  "Total revenue": "کل آمدنی",
  "Revenue & commission": "آمدنی اور کمیشن",
  "Calculated from accepted and completed bookings": "قبول شدہ اور مکمل شدہ بکنگز سے شمار کیا گیا",
  "Revenue": "آمدنی",
  "Commission": "کمیشن",
  "Jan": "جنوری", "Feb": "فروری", "Mar": "مارچ", "Apr": "اپریل", "May": "مئی", "Jun": "جون",
  "Booking status": "بکنگ کی حالت",
  "Platform commission": "پلیٹ فارم کمیشن",
  "Paid bookings": "ادا شدہ بکنگز",
  "Pending payments": "زیر التواء ادائیگیاں",
  "Commission rate": "کمیشن کی شرح",
  "Manage commission settings": "کمیشن سیٹنگز کا نظم کریں",
  "Recent booking requests": "حالیہ بکنگ درخواستیں",
  "View all": "سب دیکھیں",
  "Open complaints": "کھلی شکایات",
  "Review complaints": "شکایات کا جائزہ لیں",
  "Payment records": "ادائیگی کے ریکارڈ",
  "Review payments": "ادائیگیوں کا جائزہ لیں",
  "View and manage every booking request on the platform.": "پلیٹ فارم پر ہر بکنگ کی درخواست دیکھیں اور اس کا نظم کریں۔",
  "Track payment status for all rental bookings.": "تمام کرایہ بکنگز کی ادائیگی کی حالت دیکھیں۔",
  "Mark pending": "زیر التواء کریں",
  "Mark paid": "ادا شدہ کریں",
  "No payment records yet.": "ابھی تک کوئی ادائیگی ریکارڈ نہیں۔",
  "Payment status is simulated for this assignment prototype. No real money is collected or transferred.": "اس اسائنمنٹ پروٹو ٹائپ میں ادائیگی کی حالت فرضی ہے۔ کوئی حقیقی رقم وصول یا منتقل نہیں کی جاتی۔",
  "Review all equipment offered by owners.": "مالکان کی پیش کردہ تمام مشینری کا جائزہ لیں۔",
  "Complaints and disputes": "شکایات اور تنازعات",
  "Review issues reported by farmers or equipment owners.": "کسانوں یا مشینری مالکان کی رپورٹ کردہ مسائل کا جائزہ لیں۔",
  "Reported issues": "رپورٹ کردہ مسائل",
  "Add demo complaint": "ڈیمو شکایت شامل کریں",
  "Resolve": "حل کریں",
  "No complaints reported.": "کوئی شکایت رپورٹ نہیں ہوئی۔",
  "Demo complaint: Please review this rental issue.": "ڈیمو شکایت: براہِ کرم اس کرایہ کے مسئلے کا جائزہ لیں۔",
  "A simple overview of marketplace users.": "مارکیٹ پلیس کے صارفین کا سادہ جائزہ۔",
  "user": "صارف",
  "admin": "ایڈمن",
  "This prototype uses demo profiles and local browser data, not real registered accounts.": "یہ پروٹو ٹائپ ڈیمو پروفائلز اور مقامی براؤزر ڈیٹا استعمال کرتا ہے، حقیقی رجسٹرڈ اکاؤنٹس نہیں۔",
  "Set the platform commission charged on successful rentals.": "کامیاب کرایہ داریوں پر وصول کیا جانے والا پلیٹ فارم کمیشن مقرر کریں۔",
  "Platform commission (%)": "پلیٹ فارم کمیشن (%)",
  "Save settings": "سیٹنگز محفوظ کریں",

  /* ---------- Modals ---------- */
  "Equipment details": "مشینری کی تفصیلات",
  "Send rental request": "کرایہ کی درخواست بھیجیں",
  "Rental agreement": "کرایہ کا معاہدہ",
  "Close": "بند کریں",
  "Send booking request": "بکنگ کی درخواست بھیجیں",
  "Your name": "آپ کا نام",
  "Start date": "شروع کی تاریخ",
  "End date": "اختتامی تاریخ",
  "Additional charges (Rs.)": "اضافی چارجز (روپے)",
  "Notes for owner": "مالک کے لیے نوٹس",
  "Work details, delivery request, etc.": "کام کی تفصیل، ڈیلیوری کی درخواست وغیرہ",
  "The owner will review your request. Final price and rental terms will be confirmed before the contract is finalised.": "مالک آپ کی درخواست کا جائزہ لے گا۔ معاہدہ حتمی ہونے سے پہلے آخری قیمت اور کرایہ کی شرائط کی تصدیق کی جائے گی۔",
  "Submit booking request": "بکنگ کی درخواست جمع کرائیں",
  "End date must be after the start date.": "اختتامی تاریخ شروع کی تاریخ کے بعد ہونی چاہیے۔",
  "AgriRent Rental Agreement": "AgriRent کرایہ داری معاہدہ",
  "Booking reference:": "بکنگ حوالہ:",
  "Equipment:": "مشینری:",
  "Equipment owner:": "مشینری کا مالک:",
  "Renter:": "کرایہ دار:",
  "Rental period:": "کرایہ کی مدت:",
  "Base rental:": "بنیادی کرایہ:",
  "Additional charges:": "اضافی چارجز:",
  "Total agreed estimate:": "طے شدہ کل تخمینہ:",
  "Booking status:": "بکنگ کی حالت:",
  "Payment status:": "ادائیگی کی حالت:",
  "Notes and terms:": "نوٹس اور شرائط:",
  "No extra notes recorded.": "کوئی اضافی نوٹ درج نہیں۔",
  "The renter and equipment owner should review the equipment condition, delivery, fuel, operator, payment timing and return terms before the rental begins.": "کرایہ شروع ہونے سے پہلے کرایہ دار اور مشینری کے مالک کو مشینری کی حالت، ڈیلیوری، ایندھن، آپریٹر، ادائیگی کے وقت اور واپسی کی شرائط کا جائزہ لینا چاہیے۔",
  "Print agreement": "معاہدہ پرنٹ کریں",
  "Contact owner after booking": "بکنگ کے بعد مالک سے رابطہ کریں",

  /* ---------- Sample data (demo machines / people) ---------- */
  "MF 385 Tractor": "MF 385 ٹریکٹر",
  "Combine Harvester": "کمبائن ہارویسٹر",
  "Rotavator": "روٹاویٹر",
  "Seed Drill Machine": "سیڈ ڈرل مشین",
  "Ali Ahmed": "علی احمد",
  "Hassan Farms": "حسن فارمز",
  "Usman Machinery": "عثمان مشینری",
  "Green Field Services": "گرین فیلڈ سروسز",
  "Administrator": "ایڈمنسٹریٹر",
  "Lahore, Punjab": "لاہور، پنجاب",
  "Faisalabad, Punjab": "فیصل آباد، پنجاب",
  "Multan, Punjab": "ملتان، پنجاب",
  "Sahiwal, Punjab": "ساہیوال، پنجاب",
  "Well-maintained tractor suitable for field preparation and general farm work.": "اچھی حالت میں ٹریکٹر، کھیت کی تیاری اور عام زرعی کاموں کے لیے موزوں۔",
  "Harvester available for seasonal crop work. Operator can be arranged.": "موسمی فصل کی کٹائی کے لیے ہارویسٹر دستیاب ہے۔ آپریٹر کا انتظام کیا جا سکتا ہے۔",
  "Rotavator for soil preparation. Transport charges may apply.": "زمین کی تیاری کے لیے روٹاویٹر۔ ٹرانسپورٹ کے اضافی چارجز لاگو ہو سکتے ہیں۔",
  "Seed drill for accurate and even seed placement.": "بیج کی درست اور یکساں بوائی کے لیے سیڈ ڈرل۔"
};


Object.assign(I18N_UR, {
  /* ---------- Advance / commission / KuickPay flow ---------- */
  "Contracts": "معاہدے",
  "Contracts & verification": "معاہدے اور تصدیق",
  "Verify advance payments and finalise contracts once both parties have approved.": "دونوں فریقین کی منظوری کے بعد ایڈوانس ادائیگیوں کی تصدیق کریں اور معاہدے حتمی کریں۔",
  "Awaiting owner": "مالک کی منظوری کا انتظار",
  "Approve contract": "معاہدہ منظور کریں",
  "Verifying payment": "ادائیگی کی تصدیق جاری",
  "Awaiting admin": "ایڈمن کی منظوری کا انتظار",
  "Confirmed": "تصدیق شدہ",
  "Unpaid": "غیر ادا شدہ",
  "Verifying": "تصدیق جاری",
  "Advance": "ایڈوانس",
  "Transaction ID": "ٹرانزیکشن آئی ڈی",
  "Approvals": "منظوریاں",
  "Commission status": "کمیشن کی حالت",
  "Owner payout": "مالک کی ادائیگی",
  "Renter": "کرایہ دار",
  "Collected": "وصول شدہ",
  "Held": "روکی ہوئی",
  "Released": "جاری کی گئی",
  "Approve & pay advance": "منظور کریں اور ایڈوانس ادا کریں",
  "Verify payment": "ادائیگی کی تصدیق کریں",
  "Reject payment": "ادائیگی مسترد کریں",
  "Finalise contract": "معاہدہ حتمی کریں",
  "Mark completed": "مکمل نشان زد کریں",
  "Review": "جائزہ لیں",
  "Review now": "ابھی جائزہ لیں",
  "Review contracts": "معاہدوں کا جائزہ لیں",
  "No contracts yet.": "ابھی تک کوئی معاہدہ نہیں۔",
  "Being verified — should be done shortly": "تصدیق جاری ہے — جلد مکمل ہو جائے گی",
  "After you approve the contract and pay the advance through KuickPay, the AgriRent admin verifies it within 1.5–2 hours and then finalises the contract.": "معاہدہ منظور کرنے اور KuickPay کے ذریعے ایڈوانس ادا کرنے کے بعد AgriRent ایڈمن 1.5 سے 2 گھنٹے میں اس کی تصدیق کرتا ہے اور پھر معاہدہ حتمی کر دیتا ہے۔",

  /* rent form */
  "Number of acres": "ایکڑ کی تعداد",
  "Number of hours": "گھنٹوں کی تعداد",
  "Additional charges": "اضافی چارجز",
  "Total estimate": "کل تخمینہ",

  /* pay modal */
  "Approve contract & pay advance": "معاہدہ منظور کریں اور ایڈوانس ادا کریں",
  "Review the contract, then pay the advance through KuickPay. After you submit the payment, the AgriRent admin verifies it within 1.5–2 hours and finalises the contract.": "معاہدے کا جائزہ لیں، پھر KuickPay کے ذریعے ایڈوانس ادا کریں۔ ادائیگی جمع کرانے کے بعد AgriRent ایڈمن 1.5 سے 2 گھنٹے میں اس کی تصدیق کر کے معاہدہ حتمی کر دے گا۔",
  "Amount to pay now": "ابھی ادا کی جانے والی رقم",
  "Pay via KuickPay": "KuickPay کے ذریعے ادا کریں",
  "Demo account": "ڈیمو اکاؤنٹ",
  "KuickPay account number": "KuickPay اکاؤنٹ نمبر",
  "Account name": "اکاؤنٹ کا نام",
  "Amount": "رقم",
  "Copy account number": "اکاؤنٹ نمبر کاپی کریں",
  "Copied ✓": "کاپی ہو گیا ✓",
  "Open your bank app, JazzCash or Easypaisa → Bill Payment → KuickPay, enter the account number above and pay the exact amount.": "اپنی بینک ایپ، JazzCash یا Easypaisa کھولیں ← بل پیمنٹ ← KuickPay، اوپر دیا گیا اکاؤنٹ نمبر درج کریں اور عین رقم ادا کریں۔",
  "Transaction ID / receipt number": "ٹرانزیکشن آئی ڈی / رسید نمبر",
  "e.g. KP-12345678": "مثلاً KP-12345678",
  "I have read and approve the rental agreement": "میں نے کرایہ داری معاہدہ پڑھ لیا ہے اور اسے منظور کرتا ہوں",
  "View agreement": "معاہدہ دیکھیں",
  "Approve contract & submit payment": "معاہدہ منظور کریں اور ادائیگی جمع کرائیں",

  /* contract */
  "Rental quantity:": "کرایہ کی مقدار:",
  "Owner's net from advance:": "ایڈوانس میں سے مالک کی خالص رقم:",
  "Balance payable to owner at handover:": "حوالگی پر مالک کو واجب الادا بقیہ رقم:",
  "Commission terms:": "کمیشن کی شرائط:",
  "Contract finalisation:": "معاہدے کی حتمی منظوری:",
  "The contract becomes final only after the AgriRent admin has verified that both parties approved it and the advance payment has been received. The admin finalises the contract for both parties and collects the payment on their behalf.": "معاہدہ صرف اس وقت حتمی ہوتا ہے جب AgriRent ایڈمن تصدیق کر لے کہ دونوں فریقین نے اسے منظور کیا ہے اور ایڈوانس ادائیگی موصول ہو چکی ہے۔ ایڈمن دونوں فریقین کی طرف سے معاہدہ حتمی کرتا ہے اور ان کی طرف سے ادائیگی وصول کرتا ہے۔",
  "KuickPay account for the advance:": "ایڈوانس کے لیے KuickPay اکاؤنٹ:",
  "Payment status:": "ادائیگی کی حالت:",
  "Contract status:": "معاہدے کی حالت:",
  "Cancellation:": "منسوخی:",
  "If the owner cancels, the full advance is refunded. If the renter cancels after the contract is finalised, the commission is not refunded.": "اگر مالک منسوخ کرے تو پورا ایڈوانس واپس کیا جائے گا۔ اگر کرایہ دار معاہدہ حتمی ہونے کے بعد منسوخ کرے تو کمیشن واپس نہیں ہوگا۔",
  "Delivery to my field near Raiwind, please.": "براہِ کرم رائیونڈ کے قریب میرے کھیت میں ڈیلیوری کریں۔",
  "Wheat harvest, 5 acres.": "گندم کی کٹائی، 5 ایکڑ۔",
  "Bilal Traders": "بلال ٹریڈرز",
  "Kashif Farms": "کاشف فارمز",
  "Delivery of the seed drill was one day late.": "سیڈ ڈرل کی ڈیلیوری ایک دن تاخیر سے ہوئی۔",

  /* admin */
  "Commission collected": "وصول شدہ کمیشن",
  "Pending commissions": "زیر التواء کمیشن",
  "Payments to verify": "تصدیق طلب ادائیگیاں",
  "Needs your attention": "آپ کی توجہ درکار ہے",
  "Payments waiting for verification": "تصدیق کے منتظر ادائیگیاں",
  "Contracts ready to finalise": "حتمی کرنے کے لیے تیار معاہدے",
  "Booking requests waiting for the owner": "مالک کے منتظر بکنگ درخواستیں",
  "Calculated from finalised and completed contracts": "حتمی اور مکمل شدہ معاہدوں سے شمار کیا گیا",
  "Advance received": "موصولہ ایڈوانس",
  "Owner payouts held": "روکی گئی مالکان کی ادائیگیاں",
  "Commission is collected only when a contract is finalised. It is deducted from the verified advance; the owner's net share is released after the handover is completed.": "کمیشن صرف معاہدہ حتمی ہونے پر وصول کیا جاتا ہے۔ یہ تصدیق شدہ ایڈوانس سے کاٹا جاتا ہے؛ مالک کا خالص حصہ حوالگی مکمل ہونے کے بعد جاری کیا جاتا ہے۔",
  "Jul": "جولائی", "Aug": "اگست", "Sep": "ستمبر", "Oct": "اکتوبر", "Nov": "نومبر", "Dec": "دسمبر",

  /* settings + policy */
  "Set the advance payment and the platform commission charged on rentals.": "کرایہ داری پر ایڈوانس ادائیگی اور پلیٹ فارم کمیشن مقرر کریں۔",
  "Advance payment (% of total rent)": "ایڈوانس ادائیگی (کل کرایہ کا %)",
  "When is the commission taken?": "کمیشن کب لیا جاتا ہے؟",
  "Request: the renter sends a booking request. No fee is charged yet.": "درخواست: کرایہ دار بکنگ کی درخواست بھیجتا ہے۔ ابھی کوئی فیس نہیں لی جاتی۔",
  "Owner accepts: the owner accepts the request and approves the contract terms.": "مالک کی قبولیت: مالک درخواست قبول کرتا ہے اور معاہدے کی شرائط منظور کرتا ہے۔",
  "Advance: the renter approves the contract and pays the advance to the AgriRent KuickPay account. The admin verifies the payment within 1.5–2 hours.": "ایڈوانس: کرایہ دار معاہدہ منظور کرتا ہے اور AgriRent کے KuickPay اکاؤنٹ میں ایڈوانس ادا کرتا ہے۔ ایڈمن 1.5 سے 2 گھنٹے میں ادائیگی کی تصدیق کرتا ہے۔",
  "Finalisation: the admin finalises the contract only after both approvals and the verified advance. The commission is recognised at this point, deducted from the advance and split equally between both sides.": "حتمی منظوری: ایڈمن دونوں منظوریوں اور تصدیق شدہ ایڈوانس کے بعد ہی معاہدہ حتمی کرتا ہے۔ کمیشن اسی مرحلے پر شمار ہوتا ہے، ایڈوانس سے کاٹا جاتا ہے اور دونوں فریقین میں برابر تقسیم ہوتا ہے۔",
  "Handover: the owner receives the rest of the advance after the machine is handed over. The balance is paid by the renter directly to the owner.": "حوالگی: مشین حوالے کیے جانے کے بعد مالک کو ایڈوانس کی بقیہ رقم ملتی ہے۔ بقیہ کرایہ کرایہ دار براہِ راست مالک کو ادا کرتا ہے۔",
  "Cancellation: if the owner cancels or rejects, the full advance is refunded and no commission is charged. If the renter cancels after finalisation, the commission is not refunded.": "منسوخی: اگر مالک منسوخ یا مسترد کرے تو پورا ایڈوانس واپس ہوتا ہے اور کوئی کمیشن نہیں لیا جاتا۔ اگر کرایہ دار حتمی منظوری کے بعد منسوخ کرے تو کمیشن واپس نہیں ہوتا۔",
  "Marketplaces in Pakistan, such as Daraz, charge commission only on confirmed or delivered orders and may add provincial sales tax on the commission. Please confirm tax and legal requirements with an accountant before going live.": "پاکستان کے مارکیٹ پلیسز، مثلاً Daraz، کمیشن صرف تصدیق شدہ یا ڈیلیور ہونے والے آرڈرز پر لیتے ہیں اور کمیشن پر صوبائی سیلز ٹیکس بھی لگ سکتا ہے۔ لائیو کرنے سے پہلے ٹیکس اور قانونی تقاضے کسی اکاؤنٹنٹ سے ضرور کنفرم کر لیں۔"
});

/* Sentences with numbers: English template -> Urdu template ({name} = value) */
const I18N_TPL = [
  ["Advance due: {amt}", "واجب الادا ایڈوانس: {amt}"],
  ["Expected by {time}", "متوقع وقت: {time}"],
  ["{n} contract(s) waiting for your approval", "{n} معاہدے آپ کی منظوری کے منتظر ہیں"],
  ["Approve the contract and pay the {pct}% advance through KuickPay. Verification takes about 1.5–2 hours.", "معاہدہ منظور کریں اور KuickPay کے ذریعے {pct}% ایڈوانس ادا کریں۔ تصدیق میں تقریباً 1.5 سے 2 گھنٹے لگتے ہیں۔"],
  ["Rent for {n} day(s)", "{n} دن کا کرایہ"],
  ["Rent for {n} acre(s)", "{n} ایکڑ کا کرایہ"],
  ["Rent for {n} hour(s)", "{n} گھنٹے کا کرایہ"],
  ["Advance payable now ({pct}%)", "ابھی قابلِ ادا ایڈوانس ({pct}%)"],
  ["Platform commission ({pct}%)", "پلیٹ فارم کمیشن ({pct}%)"],
  ["Balance payable to owner at handover ({pct}%)", "حوالگی پر مالک کو واجب الادا بقیہ رقم ({pct}%)"],
  ["AgriRent's service commission is {pct}% of the total rent. It is deducted from this advance on behalf of both the renter and the owner ({half}% from each side).", "AgriRent کی سروس کمیشن کل کرایہ کا {pct}% ہے۔ یہ اس ایڈوانس سے کرایہ دار اور مالک دونوں کی طرف سے کاٹی جائے گی (ہر طرف سے {half}%)۔"],
  ["Advance payment ({pct}%):", "ایڈوانس ادائیگی ({pct}%):"],
  ["Platform commission ({pct}%):", "پلیٹ فارم کمیشن ({pct}%):"],
  ["AgriRent's overall service commission is {pct}% of the total rent ({amt}). It is deducted from the advance payment on behalf of both the renter and the owner ({half}% from each side).", "AgriRent کی مجموعی سروس کمیشن کل کرایہ کا {pct}% ({amt}) ہے۔ یہ ایڈوانس ادائیگی سے کرایہ دار اور مالک دونوں کی طرف سے کاٹی جاتی ہے (ہر طرف سے {half}%)۔"],
  ["{n} day(s)", "{n} دن"],
  ["{n} acre(s)", "{n} ایکڑ"],
  ["{n} hour(s)", "{n} گھنٹے"],
  ["Current setting: {adv}% advance and {comm}% commission. The commission is deducted from the verified advance and split equally between the renter side and the owner side ({half}% each).", "موجودہ سیٹنگ: {adv}% ایڈوانس اور {comm}% کمیشن۔ کمیشن تصدیق شدہ ایڈوانس سے کاٹا جاتا ہے اور کرایہ دار اور مالک کی طرف برابر تقسیم ہوتا ہے (ہر طرف {half}%)۔"]
];
/* English template filler used by app.js */
function FT(t, v) { return t.replace(/\{(\w+)\}/g, (_, k) => v[k]); }

/* Upper-case lookup for labels the app upper-cases (table headers, breadcrumb). */
const I18N_UR_UP = {};
Object.keys(I18N_UR).forEach(k => { I18N_UR_UP[k.toUpperCase()] = I18N_UR[k]; });

const I18N_UNIT = { day: "دن", hour: "گھنٹہ", acre: "ایکڑ" };
const I18N_STATE = { Successful: "کامیاب", Pending: "زیر التواء", Cancelled: "منسوخ" };

/* Strings that contain numbers / names are matched with patterns. */
const I18N_PATTERNS = [
  [/^Your listings \((\d+)\)$/, (m) => `آپ کی فہرستیں (${m[1]})`],
  [/^Commission \(([\d.]+)%\)$/, (m) => `کمیشن (${m[1]}%)`],
  [/^(Successful|Pending|Cancelled): (\d+)$/, (m) => `${I18N_STATE[m[1]]}: ${m[2]}`],
  [/^(\d+) equipment listings · (\d+) registered profiles$/, (m) => `${m[1]} مشینری کی فہرستیں · ${m[2]} رجسٹرڈ پروفائلز`],
  [/^(\d+) listings · (\d+) bookings$/, (m) => `${m[1]} فہرستیں · ${m[2]} بکنگز`],
  [/^Current commission: ([\d.]+)%\. This amount is calculated for accepted or completed bookings in the admin overview\.$/, (m) => `موجودہ کمیشن: ${m[1]}%۔ یہ رقم ایڈمن جائزہ میں قبول شدہ یا مکمل بکنگز کے لیے شمار کی جاتی ہے۔`],
  [/^(\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2}) \((\d+) day\(s\)\)$/, (m) => `${I18N_LTR(m[1])} سے ${I18N_LTR(m[2])} (${m[3]} دن)`],
  [/^(\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})$/, (m) => `${I18N_LTR(m[1])} سے ${I18N_LTR(m[2])}`],
  [/^⌖ (.+) · Owner: (.+)$/, (m) => `⌖ ${I18N_part(m[1])} · مالک: ${I18N_part(m[2])}`],
  [/^Contact: (.+)$/, (m) => `رابطہ: ${I18N_part(m[1])}`],
  [/^(.+) · (Rs\. [\d,]+)\/(day|hour|acre)$/, (m) => `${I18N_part(m[1])} · ${m[2]}/${I18N_UNIT[m[3]]}`],
  [/^(Rs\. [\d,]+)\/(day|hour|acre)$/, (m) => `${m[1]}/${I18N_UNIT[m[2]]}`],
  [/^Renter signature: (_+)$/, (m) => `کرایہ دار کے دستخط: ${m[1]}`],
  [/^Owner signature: (_+)$/, (m) => `مالک کے دستخط: ${m[1]}`]
];

/* keep dates / numbers left-to-right inside Urdu text */
function I18N_LTR(s) { return "\u2066" + s + "\u2069"; }

/* compile templates into regex patterns */
I18N_TPL.forEach(([en, ur]) => {
  const names = [];
  const src = en.split(/(\{\w+\})/).map(p => {
    const m = p.match(/^\{(\w+)\}$/);
    if (m) { names.push(m[1]); return m[1] === "n" ? "([\\d.]+)" : "(.+?)"; }
    return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }).join("");
  const re = new RegExp("^" + src + "$");
  I18N_PATTERNS.push([re, (m) => ur.replace(/\{(\w+)\}/g, (_, k) => m[names.indexOf(k) + 1])]);
});

function I18N_part(s) { return I18N_lookup(s.trim()) || s; }

function I18N_lookup(s) {
  if (!s) return null;
  if (I18N_UR[s]) return I18N_UR[s];
  if (I18N_UR_UP[s]) return I18N_UR_UP[s];
  for (const [re, fn] of I18N_PATTERNS) { const m = s.match(re); if (m) return fn(m); }
  /* trailing arrow: "View all equipment →"  ->  "... ←" */
  let m = s.match(/^(.*?)\s*→$/);
  if (m) { const t = I18N_lookup(m[1]); if (t) return t + " ←"; }
  /* leading symbol: "⌖ Lahore, Punjab", "● Available", "✦ Easy rentals", "— manage ..." */
  m = s.match(/^([^A-Za-z0-9#\u0600-\u06FF]+?)\s+(.+)$/);
  if (m) { const t = I18N_lookup(m[2]); if (t) return m[1] + " " + t; }
  return null;
}

/* Translate a string at runtime (alerts etc.) */
function T(s) { return lang === "ur" ? (I18N_lookup(s) || s) : s; }

/* ---------- DOM pass (works both directions, remembers the English original) ---------- */
const I18N_TEXT = new WeakMap();
function I18N_translateTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const p = n.parentNode && n.parentNode.nodeName;
    if (p === "SCRIPT" || p === "STYLE" || p === "TEXTAREA" || p === "CODE") continue;
    const cur = n.nodeValue;
    let rec = I18N_TEXT.get(n);
    if (!rec || (cur !== rec.out && cur !== rec.src)) { rec = { src: cur, out: cur }; I18N_TEXT.set(n, rec); }
    const trimmed = rec.src.trim();
    if (!trimmed) continue;
    let out = rec.src;
    if (lang === "ur") { const t = I18N_lookup(trimmed); if (t) out = rec.src.replace(trimmed, t); }
    rec.out = out;
    if (n.nodeValue !== out) n.nodeValue = out;
  }
  root.querySelectorAll("[placeholder],[title]").forEach(el => {
    ["placeholder", "title"].forEach(a => {
      if (!el.hasAttribute(a)) return;
      const cur = el.getAttribute(a), sk = "i18nSrc" + a, ok = "i18nOut" + a;
      let src = el.dataset[sk];
      if (src === undefined || (cur !== el.dataset[ok] && cur !== src)) { src = cur; el.dataset[sk] = src; }
      let out = src;
      if (lang === "ur") { const t = I18N_lookup(src.trim()); if (t) out = t; }
      el.dataset[ok] = out;
      if (cur !== out) el.setAttribute(a, out);
    });
  });
}

const I18N_OBS = new MutationObserver(() => { if (lang === "ur") applyLang(); });
function applyLang() {
  I18N_OBS.disconnect();
  try {
    document.documentElement.lang = lang === "ur" ? "ur" : "en";
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.title = lang === "ur" ? I18N_UR["AgriRent | Farm Equipment Marketplace"] : "AgriRent | Farm Equipment Marketplace";
    document.querySelectorAll(".lang-toggle").forEach(b => {
      b.querySelector(".lang-label").textContent = lang === "ur" ? "English" : "اردو";
    });
    I18N_translateTree(document.body);
  } finally {
    I18N_OBS.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
}

function setLang(l) {
  lang = l === "ur" ? "ur" : "en";
  try { localStorage.setItem(I18N_KEY, lang); } catch {}
  applyLang();
}

document.querySelectorAll(".lang-toggle").forEach(b => { b.onclick = () => setLang(lang === "ur" ? "en" : "ur"); });
applyLang();
