const form = document.getElementById('bookingForm');
const title = document.getElementById('formTitle');
const successMsg = document.getElementById('successMsg');

// detect URL param ?type=hotel or ?type=event
const params = new URLSearchParams(window.location.search);
const type = params.get('type');
if (type === "hotel") title.innerText = "Hotel Booking";
else if (type === "event") title.innerText = "Event Registration";

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // collect form data
  const formData = Object.fromEntries(new FormData(form));
  formData.type = type;

  console.log("Booking submitted:", formData);

  alert("✅ Submitted successfully!");

  successMsg.innerText = "✅ Submitted successfully!";
  successMsg.style.display = "block";

  form.reset();
});

