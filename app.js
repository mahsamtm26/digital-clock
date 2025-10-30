const clock = document.getElementById("clock");
const dateDiv = document.getElementById("date");
const settingsBtn = document.getElementById("settings-btn");
const settingsPanel = document.querySelector(".settings-panel");
const textColorPicker = document.getElementById("textColorPicker");
const bgColorPicker = document.getElementById("backgroundColorPicker")
const fontSizeInput = document.getElementById("fontSizeInput");
const saveSettings = document.getElementById("saveSettings");
const alarmHourInput = document.getElementById("alarmHour");
const alarmMinuteInput = document.getElementById("alarmMinute");
const setAlarmBtn = document.getElementById("setAlarm");
const alarmStatus = document.getElementById("alarmStatus");
const alarmModal = document.getElementById("alarmModal");
const stopAlarmBtn = document.getElementById("stopAlarm");
const snoozeAlarmBtn = document.getElementById("snoozeAlarm");
const alarmSound = document.getElementById("alarmSound");

const updateClock = () => {

    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours>= 12 ? "PM" : "AM";

    
    hours = hours%12;
    hours = hours ? hours : 12;

    const formattedTime = `${pad(hours)}:${pad(minutes)}:${pad(seconds)} ${ampm}`
    clock.textContent = formattedTime;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDiv.textContent = now.toLocaleDateString('en-US', options);
}

const pad = (num) => {
    return num < 10 ? "0" + num : num;
}

setInterval(updateClock, 1000);
updateClock();

const openAndCloseSetting = () => {
    settingsPanel.classList.toggle("show");
    
}

const saveInfo = () => {
    const textColor = textColorPicker.value;
    const bgColor = bgColorPicker.value;
    const fontSize = fontSizeInput.value;

    clock.style.color = textColor;
    clock.style.fontSize = `${fontSize}px`;
    document.body.style.backgroundColor = bgColor;

    settingsPanel.classList.remove("show");
}

// ALARM

let alarmTime = null;
let alarmSet = false;
let alarmTriggered = false;

setAlarmBtn.addEventListener("click" , () => {
    const hour = parseInt(alarmHourInput.value);
    const minute = parseInt(alarmMinuteInput.value);

    if(isNaN(hour) || isNaN(minute)){
        alarmStatus.textContent = "please enter valid number"
        return;
    }

    alarmTime = {hour,minute};
    alarmSet = true;
    alarmTriggered = false;
    alarmStatus.textContent = `✅ Alarm set for ${pad(hour)}:${pad(minute)}`;
});


const checkAlarm = () => {
    if (!alarmSet || alarmTriggered) return;

    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    if(alarmTime && currentHour === alarmTime.hour && currentMinute === alarmTime.minute){
        alarmTriggered = true;
        alarmStatus.textContent = "⏰ Wake up! Alarm ringing!";
        playAlarmWithFade(alarmSound, 3000);
        alarmModal.classList.remove("hidden");
        alarmModal.classList.add("active");
    }
};

setInterval(checkAlarm, 1000);

const stopAlarm = () => {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmModal.classList.add("hidden");
    alarmModal.classList.remove("active");
    alarmSet = false;
    alarmStatus.textContent = "🛑 Alarm stopped.";
}

// Snooze Alarm (5 minutes later)

const snooze = () => {
    alarmSound.pause();
  alarmSound.currentTime = 0;
  const snoozeTime = new Date();
  snoozeTime.setMinutes(snoozeTime.getMinutes() + 5);
  alarmTime = {
    hour: snoozeTime.getHours(),
    minute: snoozeTime.getMinutes(),
  };
  alarmSet = true;
  alarmTriggered = false;
  alarmModal.classList.add("hidden");
  alarmModal.classList.remove("active");
  alarmStatus.textContent = `😴 Snoozed! Will ring again at ${pad(alarmTime.hour)}:${pad(alarmTime.minute)}`;
};

// Fade-in Volume

const playAlarmWithFade = (audio , duration = 3000) => {
    audio.volume = 0,
    audio.play();

    const stepTime = 50;
  const steps = duration / stepTime;
  let currentStep = 0;

  const fadeInterval = setInterval(() => {
    currentStep++;
    audio.volume = Math.min(currentStep / steps, 1); // افزایش تدریجی تا 1
    if (currentStep >= steps) clearInterval(fadeInterval);
  }, stepTime);
}




settingsBtn.addEventListener("click", openAndCloseSetting);
saveSettings.addEventListener("click" , saveInfo);
stopAlarmBtn.addEventListener("click" , stopAlarm)
snoozeAlarmBtn.addEventListener("click" , snooze)