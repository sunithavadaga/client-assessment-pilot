
/****************************************************
 CLIENT ASSESSMENT PILOT
 Candidate Login and Session Management
****************************************************/

"use strict";

const API_URL =
  "https://script.google.com/macros/s/AKfycbx4pxz0-zXvG5zOpqbEthW2uwxNICKx3y693RYya6OeZhWvnRb-Di9HTpd-1JhpO6CX/exec";

const STORAGE_KEY = "client_assessment_pilot_session";

const GOOGLE_ORIGIN_ALLOWED = (origin) => {
  return origin === "https://script.google.com" ||
    /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);
};

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const assessmentSection = document.getElementById("assessmentSection");

const candidateIdInput = document.getElementById("candidateId");
const accessCodeInput = document.getElementById("accessCode");

const loginButton = document.getElementById("loginButton");
const statusMessage = document.getElementById("statusMessage");

const welcomeMessage = document.getElementById("welcomeMessage");
const sessionMessage = document.getElementById("sessionMessage");
const timerDisplay = document.getElementById("timerDisplay");

const apiForm = document.getElementById("apiForm");
const apiPayload = document.getElementById("apiPayload");

let pendingRequest = null;
let timerInterval = null;


/**************** MESSAGE DISPLAY ****************/

function showStatus(message, type = "normal") {
  statusMessage.textContent = message;

  statusMessage.style.color =
    type === "error" ? "#dc2626" :
    type === "success" ? "#15803d" :
    "#475569";
}


/**************** API REQUEST ********************/

function createRequestId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return Date.now().toString(36) +
    Math.random().toString(36).substring(2);
}

function decodeResponse(encoded) {
  let base64 = encoded
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  while (base64.length % 4) {
    base64 += "=";
  }

  const binary = atob(base64);

  const bytes = Uint8Array.from(
    binary,
    character => character.charCodeAt(0)
  );

  return JSON.parse(
    new TextDecoder().decode(bytes)
  );
}

function callBackend(data) {
  return new Promise((resolve, reject) => {

    if (pendingRequest) {
      reject(new Error("Another request is already processing."));
      return;
    }

    const requestId = createRequestId();

    const payload = {
      ...data,
      requestId: requestId
    };

    const timeout = setTimeout(() => {
      pendingRequest = null;
      reject(new Error(
        "Server response timed out. Please try again."
      ));
    }, 30000);

    pendingRequest = {
      requestId,
      resolve,
      reject,
      timeout
    };

    apiPayload.value = JSON.stringify(payload);
    apiForm.action = API_URL;

    try {
      apiForm.submit();
    } catch (error) {
      clearTimeout(timeout);
      pendingRequest = null;
      reject(error);
    }
  });
}


/**************** RECEIVE BACKEND RESPONSE *******/

window.addEventListener("message", function(event) {

  if (!GOOGLE_ORIGIN_ALLOWED(event.origin)) {
    return;
  }

  const message = event.data;

  if (
    !message ||
    message.type !== "CLIENT_ASSESSMENT_RESPONSE" ||
    typeof message.payload !== "string"
  ) {
    return;
  }

  if (!pendingRequest) {
    return;
  }

  try {
    const result = decodeResponse(message.payload);

    if (result.requestId !== pendingRequest.requestId) {
      return;
    }

    const request = pendingRequest;

    clearTimeout(request.timeout);
    pendingRequest = null;

    request.resolve(result);

  } catch (error) {
    const request = pendingRequest;

    clearTimeout(request.timeout);
    pendingRequest = null;

    request.reject(
      new Error("Unable to read the server response.")
    );
  }
});


/**************** SESSION STORAGE ****************/

function saveSession(data) {

  const session = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken,
    candidateName: data.candidateName
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(session)
  );
}

function getSavedSession() {

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : null;

  } catch (error) {
    return null;
  }
}


/**************** COUNTDOWN DISPLAY ***************/

function startCountdown(deadlineValue) {

  if (timerInterval) {
    clearInterval(timerInterval);
  }

  const deadline = new Date(deadlineValue).getTime();

  if (!Number.isFinite(deadline)) {
    timerDisplay.textContent = "Timer unavailable";
    return;
  }

  function updateTimer() {

    const remaining = Math.max(
      0,
      deadline - Date.now()
    );

    const minutes = Math.floor(
      remaining / 60000
    );

    const seconds = Math.floor(
      (remaining % 60000) / 1000
    );

    timerDisplay.textContent =
      "Time remaining: " +
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0");

    if (remaining <= 0) {

      clearInterval(timerInterval);

      sessionMessage.textContent =
        "The pilot timer has expired. " +
        "This is currently a login-only test; " +
        "automatic assessment submission is not yet implemented.";
    }
  }

  updateTimer();

  timerInterval = setInterval(updateTimer, 1000);
}


/**************** SHOW ACTIVE SESSION *************/

function showSession(data, restored = false) {

  loginSection.hidden = true;
  assessmentSection.hidden = false;

  welcomeMessage.textContent =
    "Welcome, " + data.candidateName;

  sessionMessage.textContent = restored
    ? "Your previous session has been successfully restored."
    : "Your candidate login was successful.";

  const sessionId = data.sessionId || "";

  const sessionInfo = document.createElement("p");
  sessionInfo.textContent =
    "Session ID: " + sessionId;

  sessionMessage.appendChild(
    document.createElement("br")
  );

  sessionMessage.appendChild(sessionInfo);

  const notice = document.createElement("p");
  notice.textContent =
    "PILOT TEST: MCQs, camera monitoring and final submission " +
    "are not yet enabled. Please do not use this as a live exam.";

  notice.style.color = "#b45309";
  notice.style.marginTop = "18px";

  document.getElementById("assessmentArea")
    .replaceChildren(notice);

  startCountdown(data.deadline);
}


/**************** CANDIDATE LOGIN *****************/

loginForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const candidateId = candidateIdInput.value.trim();

  const accessCode = accessCodeInput.value.trim();

  if (!candidateId || !accessCode) {
    showStatus(
      "Please enter your Candidate ID and Access Code.",
      "error"
    );
    return;
  }

  loginButton.disabled = true;
  showStatus("Verifying candidate details...");

  try {

    const result = await callBackend({
      action: "login",
      candidateId,
      accessCode
    });

    if (!result.ok) {

      showStatus(result.message, "error");
      return;
    }

    if (!result.sessionToken || !result.deadline) {
      throw new Error("Incomplete session details received.");
    }

    saveSession(result);

    accessCodeInput.value = "";

    showStatus(
      "Login successful.",
      "success"
    );

    showSession(result, false);

  } catch (error) {

    showStatus(
      error.message || "Unable to connect to the server.",
      "error"
    );

  } finally {

    loginButton.disabled = false;

  }
});


/**************** RESUME EXISTING SESSION *********/

async function restoreSession() {

  const saved = getSavedSession();

  if (!saved) {
    return;
  }

  loginButton.disabled = true;

  showStatus("Checking your previous assessment session...");

  try {

    const result = await callBackend({
      action: "resume",
      candidateId: saved.candidateId,
      sessionToken: saved.sessionToken
    });

    if (!result.ok) {

      showStatus(
        result.message || "Unable to resume the existing session.",
        "error"
      );

      loginButton.disabled = true;
      return;
    }

    showSession(result, true);

  } catch (error) {

    showStatus(
      "Could not verify your existing session. " +
      "Please contact the assessment administrator.",
      "error"
    );

    loginButton.disabled = true;
  }
}


/**************** INITIALIZE **********************/

document.addEventListener("DOMContentLoaded", function() {
  restoreSession();
});
