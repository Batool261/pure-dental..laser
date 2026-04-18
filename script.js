console.log("JS connected");
// ===============================
// ⭐ فتح/إغلاق المنيو على الموبايل
// ===============================
const mobileBtn = document.getElementById("mobileMenuBtn");
const navbar = document.querySelector(".navbar");

if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

// ===============================
// تأثير تغيير شكل الهيدر عند التمرير
// ===============================
window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});


// ===============================
// فتح نافذة الحجز عند الضغط على الأزرار
// ===============================
document.querySelectorAll('.book-btn, .hero-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('bookingPopup').style.display = 'flex';
    });
});


// ===============================
// إغلاق النافذة عند الضغط على ×
// ===============================
document.getElementById('closePopup').addEventListener('click', function() {
    document.getElementById('bookingPopup').style.display = 'none';
});


// ===============================
// إغلاق النافذة عند الضغط خارجها
// ===============================
window.addEventListener('click', function(e) {
    const popup = document.getElementById('bookingPopup');
    if (e.target === popup) {
        popup.style.display = 'none';
    }
});


// ===============================
// عند إرسال الفورم → لودر → نجاح (بدون صوت)
// ===============================
document.querySelector('.popup-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const loader = document.getElementById('loadingSpinner');
    const success = document.getElementById('successMessage');
    const popup = document.getElementById('bookingPopup');

    // إظهار دائرة التحميل
    loader.style.display = 'flex';

    // بعد ثانيتين: إخفاء التحميل → إظهار رسالة النجاح
    setTimeout(() => {
        loader.style.display = 'none';
        success.style.display = 'flex';

        // بعد 3 ثواني: إخفاء الرسالة وإغلاق النافذة
        setTimeout(() => {
            success.style.display = 'none';
            popup.style.display = 'none';
        }, 3000);

    }, 2000);
});


document.querySelectorAll(".dropdown-toggle").forEach(item => {
    item.addEventListener("click", function (e) {
        e.preventDefault();
        this.parentElement.classList.toggle("open");
    });
});



// ===============================
// نافذة تفاصيل الإجراء الطبي
// ===============================
function showProcedure(title, desc, imgSrc) {
    document.getElementById("procedureTitle").textContent = title;
    document.getElementById("procedureDesc").textContent = desc;
    document.getElementById("procedureImage").src = imgSrc;

    document.getElementById("procedurePopup").style.display = "flex";
}

document.getElementById("closeProcedure").onclick = function() {
    document.getElementById("procedurePopup").style.display = "none";
};



// ===============================
// زر احجز الآن داخل نافذة الإجراء
// ===============================
document.querySelector(".procedure-book-btn").onclick = function(e) {
    e.preventDefault();
    document.getElementById("procedurePopup").style.display = "none";
    document.getElementById("bookingPopup").style.display = "flex";
};
 const doctorSchedules = {
    ahmad_sy: {
        name: "د. أحمد",
        days: ["الأحد", "الثلاثاء", "الخميس"],
        times: ["10:00", "12:00", "14:00", "16:00"]
    },
    rama_sy: {
        name: "د. راما",
        days: ["السبت", "الإثنين", "الأربعاء"],
        times: ["09:00", "11:00", "13:00", "15:00"]
    },
    lina_sy: {
        name: "د. لينا",
        days: ["الأحد", "الإثنين", "الأربعاء"],
        times: ["11:00", "13:00", "17:00"]
    },
    yousef_sy: {
        name: "د. يوسف",
        days: ["الثلاثاء", "الخميس"],
        times: ["12:00", "14:00", "18:00"]
    },

    // الأردن
    nadine_jo: { name: "د. نادين", days: ["الأحد", "الثلاثاء"], times: ["10:00", "12:00", "14:00"] },
    raed_jo: { name: "د. رائد", days: ["الإثنين", "الأربعاء"], times: ["09:00", "11:00", "13:00"] },
    judi_jo: { name: "د. جودي", days: ["السبت", "الخميس"], times: ["10:00", "12:00", "16:00"] },
    feras_jo: { name: "د. فراس", days: ["الأحد", "الإثنين", "الأربعاء"], times: ["09:00", "12:00", "15:00"] },

    // مصر
    hossam_eg: { name: "د. حسام", days: ["الثلاثاء", "الخميس"], times: ["11:00", "13:00", "17:00"] },
    mariam_eg: { name: "د. مريم", days: ["الأحد", "الأربعاء"], times: ["10:00", "12:00", "14:00"] },
    tarek_eg: { name: "د. طارق", days: ["السبت", "الإثنين"], times: ["09:00", "11:00", "13:00"] },
    yasmin_eg: { name: "د. ياسمين", days: ["الثلاثاء", "الخميس"], times: ["10:00", "12:00", "15:00"] }
};


document.querySelectorAll(".book-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();

        const doctorID = this.dataset.doctor;
        const doctorName = this.dataset.name;

        document.getElementById("selectedDoctorID").value = doctorID;
        document.getElementById("selectedDoctorName").value = doctorName;

        loadDoctorSchedule(doctorID);

        document.getElementById("bookingPopup").style.display = "flex";
    });
});


function loadDoctorSchedule(doctorID) {
    const schedule = doctorSchedules[doctorID];

    const daySelect = document.getElementById("daySelect");
    const timeSelect = document.getElementById("timeSelect");

    daySelect.innerHTML = "<option value=''>اختر اليوم</option>";
    timeSelect.innerHTML = "<option value=''>اختر الوقت</option>";

    schedule.days.forEach(day => {
        const opt = document.createElement("option");
        opt.value = day;
        opt.textContent = day;
        daySelect.appendChild(opt);
    });

    daySelect.onchange = async function () {
        timeSelect.innerHTML = "<option value=''>اختر الوقت</option>";

        const selectedDay = this.value;

        // جلب المواعيد المحجوزة من السيرفر
        const res = await fetch(`/api/booked?doctor=${doctorID}&day=${selectedDay}`);
        const bookedTimes = await res.json();

        schedule.times.forEach(time => {
            const opt = document.createElement("option");
            opt.value = time;

            if (bookedTimes.includes(time)) {
                opt.textContent = `${time} (محجوز)`;
                opt.disabled = true;
            } else {
                opt.textContent = time;
            }

            timeSelect.appendChild(opt);
        });
    };
}


// ===============================
// المساعد الطبي – إرسال السؤال وجلب الرد
// ===============================
document
  .querySelector(".assistant-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const question = document
      .querySelector(".assistant-form textarea")
      .value.trim();

    const responseBox = document.getElementById("assistantResponse");

    if (!question) return;

    responseBox.innerHTML = "<p>جاري معالجة سؤالك...</p>";

    try {
      const res = await fetch("http://localhost:3000/medical-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });

      const data = await res.json();

     responseBox.innerHTML = `<p>${data.reply}</p>`;
    } catch (err) {
      responseBox.innerHTML = "<p>حدث خطأ في الاتصال بالخادم</p>";
    }
  });

