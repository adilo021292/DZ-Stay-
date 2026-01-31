const bookButton = document.getElementById("bookButton");
const bookingForm = document.getElementById("bookingForm");
const form = document.getElementById("form");

// عند الضغط على زر "احجز الآن" يظهر النموذج
bookButton.addEventListener("click", () => {
  bookingForm.classList.toggle("hidden");
});

// عند إرسال النموذج
form.addEventListener("submit", (e) => {
  e.preventDefault(); // منع إعادة تحميل الصفحة
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;

  alert(`شكراً ${name}! تم استلام حجزك بتاريخ ${date}. تفاصيل أرسلت إلى ${email}.`);

  // إعادة تعيين النموذج
  form.reset();
  bookingForm.classList.add("hidden");
});
