document.getElementById("akanForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const birthdate = document.getElementById("birthdate").value;
  const gender = document.querySelector("input[name='gender']:checked");

  const resultCard = document.getElementById("resultCard");
  const akanNameDisplay = document.getElementById("akanNameDisplay");
  const dayOfWeekDisplay = document.getElementById("dayOfWeekDisplay");

  // Reset result
  resultCard.classList.add("hidden");

  if (!birthdate || !gender) {
    alert("Please select both your birthdate and gender.");
    return;
  }

  const date = new Date(birthdate);
  const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday

  const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
  const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

  const akanName =
    gender.value === "male" ? maleNames[dayOfWeek] : femaleNames[dayOfWeek];

  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

  // Display result
  akanNameDisplay.textContent = akanName;
  dayOfWeekDisplay.textContent = `Born on a ${dayName}`;
  resultCard.classList.remove("hidden");
});
