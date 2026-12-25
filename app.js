/****************************************************
 CLIENT ASSESSMENT PILOT — STEP 22
 10 sample MCQs | 20-minute test | autosave | grading
 The answer key is NOT present in this public file.
****************************************************/

"use strict";

const API_URL = "https://script.google.com/macros/s/AKfycbx4pxz0-zXvG5zOpqbEthW2uwxNICKx3y693RYya6OeZhWvnRb-Di9HTpd-1JhpO6CX/exec";
const STORAGE_KEY = "client_assessment_pilot_session";
const ALLOWED_RESPONSE_ORIGINS = origin =>
  origin === "https://script.google.com" ||
  /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);

const QUESTIONS = [
  {
    id: "Q1", topic: "Excel", text: "A sales analyst has 99 transaction rows. Column B contains order statuses, and the analyst needs to count only rows marked Delivered. Which formula is most appropriate?",
    options: {
      A: "=COUNT(B2:B100)",
      B: '=COUNTIF(B2:B100,"Delivered")',
      C: "=SUM(B2:B100)",
      D: "=COUNTA(B2:B100)"
    }
  },
  {
    id: "Q2", topic: "Excel", text: "A product table contains ProductID and Price. Cell A2 contains a ProductID, and the analyst wants the matching price with a message if the ID is missing. Which formula is best?",
    options: {
      A: "=SUMIF(Products[ProductID],A2,Products[Price])",
      B: "=COUNTIF(Products[ProductID],A2)",
      C: '=XLOOKUP(A2,Products[ProductID],Products[Price],"Not found")',
      D: "=CONCAT(A2,Products[Price])"
    }
  },
  {
    id: "Q3", topic: "Excel", text: "A transaction file contains duplicate rows caused by repeated imports. The analyst must remove exact duplicate records while retaining one copy. Which Excel feature should be used?",
    options: {
      A: "Data → Remove Duplicates",
      B: "Sort Z to A",
      C: "Text to Columns",
      D: "Conditional Formatting"
    }
  },
  {
    id: "Q4", topic: "Power BI", text: "A report needs a Total Sales measure that responds to report filters and slicers. Which DAX expression is the best starting point?",
    options: {
      A: "Total Sales = COUNTROWS(Sales)",
      B: "Total Sales = SUM(Sales[Amount])",
      C: "Total Sales = AVERAGE(Sales[Amount])",
      D: "Total Sales = DISTINCTCOUNT(Sales[Amount])"
    }
  },
  {
    id: "Q5", topic: "Power BI", text: "A Customer table has one row per customer. A Sales table can have many transactions for the same customer. Which relationship is normally appropriate?",
    options: {
      A: "Customer[CustomerID] one-to-many Sales[CustomerID]",
      B: "Customer and Sales must be many-to-many",
      C: "No relationship is needed",
      D: "A one-to-one relationship from Sales to Customer"
    }
  },
  {
    id: "Q6", topic: "SQL", text: "A query groups orders by customer and should return only customers whose total spending exceeds 10,000. Which clause filters the grouped totals?",
    options: {
      A: "WHERE SUM(order_total) > 10000",
      B: "ORDER BY SUM(order_total) > 10000",
      C: "HAVING SUM(order_total) > 10000",
      D: "DISTINCT SUM(order_total) > 10000"
    }
  },
  {
    id: "Q7", topic: "SQL", text: "An analyst must list every customer, including customers who have never placed an order. Which join should be used when Customers is the left table?",
    options: {
      A: "INNER JOIN Orders",
      B: "LEFT JOIN Orders",
      C: "CROSS JOIN Orders",
      D: "SELF JOIN Orders"
    }
  },
  {
    id: "Q8", topic: "SQL", text: "An analyst wants to define a named temporary result set at the beginning of a query and reference it in the main SELECT statement. Which SQL construct is designed for this?",
    options: {
      A: "TRIGGER",
      B: "INDEX",
      C: "VIEW",
      D: "WITH common_table_expression AS (...)"
    }
  },
  {
    id: "Q9", topic: "Python / Pandas", text: "A DataFrame named df has columns Region and Sales. The analyst wants total sales for each region. Which Pandas expression is correct?",
    options: {
      A: 'df.groupby("Region")["Sales"].sum()',
      B: 'df["Region"].sum("Sales")',
      C: 'df.groupby("Sales")["Region"].count()',
      D: 'df["Sales"].unique("Region")'
    }
  },
  {
    id: "Q10", topic: "Python / Pandas", text: "Before cleaning a DataFrame, an analyst wants to count missing values in every column. Which expression is correct?",
    options: {
      A: "df.countna()",
      B: "df.nulls().count()",
      C: "df.isna().sum()",
      D: "df.empty.sum()"
    }
  }
];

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
const assessmentArea = document.getElementById("assessmentArea");
const apiForm = document.getElementById("apiForm");
const apiPayload = document.getElementById("apiPayload");

let pendingRequest = null;
let timerInterval = null;
let sessionState = null;
let answers = createEmptyAnswers();
let currentQuestionIndex = 0;
let answerVersion = 0;
let savedVersion = 0;
let savePumpPromise = null;
let isSubmitting = false;
let isCompleted = false;
let saveStatusNode = null;

function createEmptyAnswers() {
  const result = {};
  QUESTIONS.forEach(q => result[q.id] = "");
  return result;
}

function showStatus(message, type = "normal") {
  statusMessage.textContent = message;
  statusMessage.style.color = type === "error" ? "#b91c1c" : type === "success" ? "#15803d" : "#475569";
}

function createRequestId() {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function decodeResponse(encoded) {
  let base64 = String(encoded).replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function callBackend(data) {
  return new Promise((resolve, reject) => {
    if (pendingRequest) {
      reject(new Error("A server request is still processing. Please wait a moment."));
      return;
    }

    const requestId = createRequestId();
    const payload = Object.assign({}, data, { requestId });
    const timeout = setTimeout(() => {
      pendingRequest = null;
      reject(new Error("The server did not respond in time. Check your connection and try again."));
    }, 30000);

    pendingRequest = { requestId, resolve, reject, timeout };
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

window.addEventListener("message", event => {
  if (!ALLOWED_RESPONSE_ORIGINS(event.origin)) return;
  const message = event.data;
  if (!message || message.type !== "CLIENT_ASSESSMENT_RESPONSE" || typeof message.payload !== "string") return;
  if (!pendingRequest) return;

  try {
    const result = decodeResponse(message.payload);
    if (result.requestId !== pendingRequest.requestId) return;
    const pending = pendingRequest;
    clearTimeout(pending.timeout);
    pendingRequest = null;
    pending.resolve(result);
  } catch (error) {
    const pending = pendingRequest;
    clearTimeout(pending.timeout);
    pendingRequest = null;
    pending.reject(new Error("Unable to read the server response."));
  }
});

function saveSession(data) {
  const stored = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken,
    candidateName: data.candidateName
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

function getSavedSession() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    return null;
  }
}

function updateSaveStatus(text, kind = "normal") {
  if (!saveStatusNode) return;
  saveStatusNode.textContent = text;
  saveStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function applyServerAnswers(serverAnswers) {
  answers = createEmptyAnswers();
  if (serverAnswers && typeof serverAnswers === "object") {
    QUESTIONS.forEach(q => {
      const value = String(serverAnswers[q.id] || "").toUpperCase();
      if (["A", "B", "C", "D"].includes(value)) answers[q.id] = value;
    });
  }
  answerVersion = 0;
  savedVersion = 0;
}

function showActiveSession(data, restored) {
  sessionState = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken || (getSavedSession() || {}).sessionToken,
    candidateName: data.candidateName,
    sessionId: data.sessionId,
    deadline: data.deadline,
    localDeadline: Number.isFinite(Number(data.remainingMs))
      ? Date.now() + Number(data.remainingMs)
      : new Date(data.deadline).getTime()
  };

  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.textContent = "Welcome, " + sessionState.candidateName;
  sessionMessage.textContent = (restored ? "Your previous session has been restored." : "Your assessment has started.") + " Session ID: " + sessionState.sessionId;

  renderCurrentQuestion();
  startCountdown(sessionState.localDeadline);
  updateSaveStatus("All answers saved", "success");
}

function renderCurrentQuestion() {
  if (!sessionState || isCompleted) return;
  const q = QUESTIONS[currentQuestionIndex];
  assessmentArea.replaceChildren();

  const topRow = document.createElement("div");
  topRow.className = "mcq-top-row";
  const number = document.createElement("div");
  number.className = "question-count";
  number.textContent = "Question " + (currentQuestionIndex + 1) + " of " + QUESTIONS.length + " · 1 mark";
  const topic = document.createElement("span");
  topic.className = "topic-tag";
  topic.textContent = q.topic;
  topRow.append(number, topic);

  const progress = document.createElement("div");
  progress.className = "progress-track";
  const progressFill = document.createElement("div");
  progressFill.className = "progress-fill";
  progressFill.style.width = ((currentQuestionIndex + 1) / QUESTIONS.length * 100) + "%";
  progress.appendChild(progressFill);

  const questionText = document.createElement("h3");
  questionText.className = "question-text";
  questionText.textContent = q.text;

  const optionsWrap = document.createElement("div");
  optionsWrap.className = "mcq-options";
  Object.entries(q.options).forEach(([letter, labelText]) => {
    const label = document.createElement("label");
    label.className = "mcq-option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer-" + q.id;
    radio.value = letter;
    radio.checked = answers[q.id] === letter;
    radio.disabled = isSubmitting;
    radio.addEventListener("change", () => {
      answers[q.id] = letter;
      answerVersion++;
      renderCurrentQuestion();
      updateSaveStatus("Saving your answer…");
      flushAnswers().catch(error => updateSaveStatus(error.message, "error"));
    });
    const letterNode = document.createElement("span");
    letterNode.className = "option-letter";
    letterNode.textContent = letter;
    const textNode = document.createElement("span");
    textNode.className = "option-text";
    textNode.textContent = labelText;
    label.append(radio, letterNode, textNode);
    if (answers[q.id] === letter) label.classList.add("selected");
    optionsWrap.appendChild(label);
  });

  const nav = document.createElement("div");
  nav.className = "question-nav";
  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "secondary-button";
  previous.textContent = "Previous";
  previous.disabled = currentQuestionIndex === 0 || isSubmitting;
  previous.addEventListener("click", () => {
    currentQuestionIndex--;
    renderCurrentQuestion();
  });

  const next = document.createElement("button");
  next.type = "button";
  next.className = "primary-button";
  next.textContent = currentQuestionIndex === QUESTIONS.length - 1 ? "Review answers" : "Next question";
  next.disabled = isSubmitting;
  next.addEventListener("click", () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      currentQuestionIndex++;
      renderCurrentQuestion();
    } else {
      showReviewSummary();
    }
  });

  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "submit-button";
  submit.textContent = "Submit assessment";
  submit.disabled = isSubmitting;
  submit.addEventListener("click", () => submitAssessment(false));

  const saveStatus = document.createElement("p");
  saveStatus.id = "answerSaveStatus";
  saveStatus.className = "save-status";
  saveStatusNode = saveStatus;

  nav.append(previous, next);
  assessmentArea.append(topRow, progress, questionText, optionsWrap, saveStatus, nav, submit);
  updateSaveStatus("All answers saved", "success");
}

function showReviewSummary() {
  const answered = QUESTIONS.filter(q => Boolean(answers[q.id])).length;
  const unanswered = QUESTIONS.length - answered;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Review your answers";
  const intro = document.createElement("p");
  intro.className = "review-intro";
  intro.textContent = unanswered
    ? answered + " of 10 answered. " + unanswered + " question(s) are unanswered. You can edit them before submitting."
    : "All 10 questions have an answer. Review them before submitting.";
  assessmentArea.append(heading, intro);

  QUESTIONS.forEach((q, index) => {
    const row = document.createElement("div");
    row.className = "review-row";
    const label = document.createElement("span");
    label.textContent = "Q" + (index + 1) + " · " + q.topic + " · " + (answers[q.id] ? "Answer " + answers[q.id] : "Not answered");
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary-button review-edit-button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => {
      currentQuestionIndex = index;
      renderCurrentQuestion();
    });
    row.append(label, edit);
    assessmentArea.appendChild(row);
  });

  const saveStatus = document.createElement("p");
  saveStatus.className = "save-status";
  saveStatusNode = saveStatus;
  assessmentArea.appendChild(saveStatus);

  const actions = document.createElement("div");
  actions.className = "review-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "Back to questions";
  back.addEventListener("click", () => {
    currentQuestionIndex = 0;
    renderCurrentQuestion();
  });
  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "submit-button";
  submit.textContent = "Submit assessment";
  submit.disabled = isSubmitting;
  submit.addEventListener("click", () => submitAssessment(false));
  actions.append(back, submit);
  assessmentArea.appendChild(actions);
  updateSaveStatus("Answers are saved automatically when you select an option.", "success");
}

async function flushAnswers() {
  if (!sessionState || isCompleted) return true;
  if (savePumpPromise) return savePumpPromise;

  savePumpPromise = (async () => {
    while (savedVersion < answerVersion) {
      const sendingVersion = answerVersion;
      const snapshot = Object.assign({}, answers);
      const result = await callBackend({
        action: "saveAnswers",
        candidateId: sessionState.candidateId,
        sessionToken: sessionState.sessionToken,
        answers: snapshot
      });

      if (!result.ok) {
        if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
          showCompleted(result);
          return false;
        }
        throw new Error(result.message || "Answer could not be saved.");
      }

      savedVersion = sendingVersion;
      updateSaveStatus("All answers saved", "success");
    }
    return true;
  })();

  try {
    return await savePumpPromise;
  } finally {
    savePumpPromise = null;
  }
}

function startCountdown(deadlineValue) {
  if (timerInterval) clearInterval(timerInterval);
  const deadline = new Date(deadlineValue).getTime();
  if (!Number.isFinite(deadline)) {
    timerDisplay.textContent = "Timer unavailable";
    return;
  }

  const tick = () => {
    const remaining = Math.max(0, deadline - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    timerDisplay.textContent = "Time remaining: " + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    if (remaining <= 0) {
      clearInterval(timerInterval);
      submitAssessment(true);
    }
  };
  tick();
  timerInterval = setInterval(tick, 500);
}

async function submitAssessment(automatic) {
  if (!sessionState || isSubmitting || isCompleted) return;
  if (!automatic && !window.confirm("Submit your assessment now? You will not be able to change your answers after submission.")) return;

  isSubmitting = true;
  updateSaveStatus(automatic ? "Time is up. Submitting your answers…" : "Saving and submitting your answers…");
  try {
    const saved = await flushAnswers();
    if (saved === false || isCompleted) return;

    const result = await callBackend({
      action: "submitAssessment",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      auto: Boolean(automatic)
    });

    if (!result.ok) throw new Error(result.message || "Submission could not be completed.");
    showCompleted(result);
  } catch (error) {
    updateSaveStatus("Submission issue: " + error.message + ". Your previously saved answers remain on the server.", "error");
  } finally {
    isSubmitting = false;
  }
}

function showCompleted(result) {
  if (timerInterval) clearInterval(timerInterval);
  isCompleted = true;
  isSubmitting = false;
  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.textContent = "Assessment submitted";
  sessionMessage.textContent = "Your attempt is recorded. Session ID: " + (result.sessionId || (sessionState && sessionState.sessionId) || "");
  timerDisplay.textContent = "Submission complete";
  assessmentArea.replaceChildren();

  const card = document.createElement("div");
  card.className = "completion-card";
  const title = document.createElement("h3");
  title.textContent = "Thank you. Your assessment has been submitted.";
  const score = document.createElement("p");
  score.className = "final-score";
  score.textContent = "Your score: " + (Number(result.score || 0)) + " / 10";
  const note = document.createElement("p");
  note.textContent = "Your responses have been recorded. You cannot start another attempt with this candidate ID.";
  card.append(title, score, note);
  assessmentArea.appendChild(card);
}

async function handleLogin(event) {
  event.preventDefault();
  const candidateId = candidateIdInput.value.trim();
  const accessCode = accessCodeInput.value.trim();
  if (!candidateId || !accessCode) {
    showStatus("Enter your Candidate ID and access code.", "error");
    return;
  }

  loginButton.disabled = true;
  showStatus("Verifying candidate details…");
  try {
    const result = await callBackend({ action: "login", candidateId, accessCode });
    if (!result.ok) {
      showStatus(result.message || "Login unsuccessful.", "error");
      return;
    }
    if (!result.sessionToken || !result.deadline) throw new Error("The server returned incomplete session details.");
    saveSession(result);
    accessCodeInput.value = "";
    applyServerAnswers(result.answers);
    isCompleted = false;
    answerVersion = 0;
    savedVersion = 0;
    showStatus("Login successful.", "success");
    showActiveSession(result, false);
  } catch (error) {
    showStatus(error.message || "Unable to connect to the assessment server.", "error");
  } finally {
    loginButton.disabled = false;
  }
}

async function restoreSession() {
  const saved = getSavedSession();
  if (!saved) return;
  loginButton.disabled = true;
  showStatus("Checking your existing assessment session…");
  try {
    const result = await callBackend({
      action: "resume",
      candidateId: saved.candidateId,
      sessionToken: saved.sessionToken
    });
    if (!result.ok) {
      showStatus(result.message || "Unable to resume this session. Contact the administrator.", "error");
      return;
    }
    if (result.completed) {
      sessionState = { candidateId: result.candidateId, candidateName: result.candidateName, sessionId: result.sessionId };
      showCompleted(result);
      return;
    }
    applyServerAnswers(result.answers);
    isCompleted = false;
    showActiveSession(Object.assign({}, result, { sessionToken: saved.sessionToken }), true);
  } catch (error) {
    showStatus("Could not verify your saved session. Contact the administrator.", "error");
  } finally {
    loginButton.disabled = false;
  }
}

loginForm.addEventListener("submit", handleLogin);
document.addEventListener("DOMContentLoaded", restoreSession);
