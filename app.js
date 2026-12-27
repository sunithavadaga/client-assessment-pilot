/****************************************************
 CLIENT ASSESSMENT PILOT — STEP 30: 20 MCQs + SQL + PYTHON
 20 intermediate MCQs | SQL task | Python task | 100 marks | 20-minute test
 The answer key is NOT present in this public file.
****************************************************/

"use strict";

const API_URL = "https://script.google.com/macros/s/AKfycbx4pxz0-zXvG5zOpqbEthW2uwxNICKx3y693RYya6OeZhWvnRb-Di9HTpd-1JhpO6CX/exec";
const STORAGE_KEY = "client_assessment_pilot_session";
const ALLOWED_RESPONSE_ORIGINS = origin =>
  origin === "https://script.google.com" ||
  /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);

const CAMERA_INTERVAL_MINUTES = 5;
const MEDIAPIPE_VERSION = "1.5.0";
const FACE_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";
const MEDIAPIPE_BUNDLE_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/vision_bundle.mjs`;

const QUESTIONS = [
  // EXCEL — 4 questions
  {
    id: "Q1", topic: "Excel", text: "A sales analyst needs total revenue for the East region during January 2026. Region is in column B, OrderDate in column A and Revenue in column D. Which formula correctly applies all three conditions?",
    options: {
      A: '=SUMIF(B2:B500,"East",D2:D500)',
      B: '=SUMIFS(D2:D500,B2:B500,"East",A2:A500,">="&DATE(2026,1,1),A2:A500,"<"&DATE(2026,2,1))',
      C: '=COUNTIFS(B2:B500,"East",A2:A500,"January")',
      D: '=AVERAGEIFS(D2:D500,B2:B500,"East")'
    }
  },
  {
    id: "Q2", topic: "Excel", text: "An analyst uses a PivotTable to report the number of unique customers, but several customers have multiple transactions. Which PivotTable capability should be used?",
    options: {
      A: "Count the CustomerID field in a normal PivotTable",
      B: "Add CustomerID to the Rows area",
      C: "Use Distinct Count after adding the data to the Data Model",
      D: "Sort CustomerID and use Grand Total"
    }
  },
  {
    id: "Q3", topic: "Excel", text: "A worksheet is filtered to show only active transactions. The analyst wants a total that updates to include visible filtered rows and exclude manually hidden rows. Which function is most suitable?",
    options: {
      A: "SUM",
      B: "COUNT",
      C: "AVERAGE",
      D: "SUBTOTAL with function_num 109"
    }
  },
  {
    id: "Q4", topic: "Excel", text: "A lookup formula sometimes returns #N/A when a product code is missing. The report should display the text Not Found instead. Which formula is the best choice?",
    options: {
      A: '=IFERROR(XLOOKUP(G2,A2:A100,C2:C100),"Not Found")',
      B: '=SUM(G2,A2:A100)',
      C: '=COUNTIF(A2:A100,G2)',
      D: '=CONCAT(G2,C2:C100)'
    }
  },

  // POWER BI — 4 questions
  {
    id: "Q5", topic: "Power BI", text: "A report needs a Total Sales value that changes when users select a region or product category in slicers. Which DAX expression should be created as a measure?",
    options: {
      A: "Total Sales = COUNTROWS(Sales)",
      B: "Total Sales = SUM(Sales[NetAmount])",
      C: "Total Sales = MAX(Sales[NetAmount])",
      D: "Total Sales = DISTINCTCOUNT(Sales[NetAmount])"
    }
  },
  {
    id: "Q6", topic: "Power BI", text: "A Total Sales measure already exists. The analyst needs a second measure that shows sales only for the Furniture category while retaining other report filters. Which DAX pattern is appropriate?",
    options: {
      A: "SUMX(Furniture, [Total Sales])",
      B: "FILTER([Total Sales], Product[Category])",
      C: 'CALCULATE([Total Sales], Product[Category] = "Furniture")',
      D: "RELATED([Total Sales])"
    }
  },
  {
    id: "Q7", topic: "Power BI", text: "A Sales table contains many rows for each product, while the Product table contains one row per ProductID. Which relationship is normally appropriate in a star schema?",
    options: {
      A: "Many-to-many from Product to Sales",
      B: "One-to-one from Product to Sales",
      C: "Many-to-one from Product to Sales with bidirectional filtering always enabled",
      D: "One-to-many from Product[ProductID] to Sales[ProductID]"
    }
  },
  {
    id: "Q8", topic: "Power BI", text: "A calculated total must respond dynamically to slicers and visual filters. Which statement best explains why a measure is preferred over a calculated column for this requirement?",
    options: {
      A: "A measure is evaluated in the current filter context when the visual is queried",
      B: "A measure stores a separate result permanently in every table row",
      C: "A calculated column always refreshes when a slicer changes",
      D: "Measures can only contain text values"
    }
  },

  // POWER QUERY — 4 questions
  {
    id: "Q9", topic: "Power Query", text: "A folder contains one Excel file for each month, and every file has the same column structure. The analyst wants one refreshable table containing all months. Which Power Query approach is most appropriate?",
    options: {
      A: "Import each file as a separate manual table and copy rows",
      B: "Get Data → From Folder, then Combine and Transform",
      C: "Use Conditional Formatting",
      D: "Create a relationship between the files"
    }
  },
  {
    id: "Q10", topic: "Power Query", text: "A CSV import contains three report-title rows before the actual column headings. Which sequence should the analyst use to prepare the table correctly?",
    options: {
      A: "Remove Columns, then Group By",
      B: "Split Column, then Merge Queries",
      C: "Remove Top Rows (3), then Use First Row as Headers",
      D: "Replace Values, then Pivot Column"
    }
  },
  {
    id: "Q11", topic: "Power Query", text: "A monthly report has separate columns for Jan, Feb, Mar and Apr. The analyst wants a tidy table with one Month column and one Sales column for easier analysis. Which transformation should be used?",
    options: {
      A: "Transpose only",
      B: "Group By",
      C: "Merge Columns",
      D: "Unpivot Columns"
    }
  },
  {
    id: "Q12", topic: "Power Query", text: "A date column contains values such as 31/12/2025, but Power Query interprets them incorrectly because the computer uses a different regional format. What is the best fix?",
    options: {
      A: "Change Type → Using Locale and select the correct regional format",
      B: "Remove all date values",
      C: "Convert the date to a whole number",
      D: "Sort the column descending"
    }
  },

  // SQL — 4 questions
  {
    id: "Q13", topic: "SQL", text: "An analyst groups orders by CustomerID and wants only customers whose total order value is greater than 50,000. Which clause filters the aggregated groups?",
    options: {
      A: "WHERE SUM(OrderValue) > 50000",
      B: "HAVING SUM(OrderValue) > 50000",
      C: "ORDER BY SUM(OrderValue) > 50000",
      D: "DISTINCT SUM(OrderValue) > 50000"
    }
  },
  {
    id: "Q14", topic: "SQL", text: "A report must list every customer, including customers who have not placed any orders. After a LEFT JOIN from Customers to Orders, which expression correctly counts only actual orders?",
    options: {
      A: "COUNT(*)",
      B: "SUM(Customers.CustomerID)",
      C: "COUNT(Orders.OrderID)",
      D: "COUNT(DISTINCT Customers.CustomerID)"
    }
  },
  {
    id: "Q15", topic: "SQL", text: "An orders table has multiple orders per customer. The analyst needs to identify the most recent order for each customer using a window function. Which expression is appropriate?",
    options: {
      A: "ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate DESC)",
      B: "COUNT(*) OVER (ORDER BY CustomerID)",
      C: "SUM(OrderDate) GROUP BY CustomerID",
      D: "RANK(CustomerID)"
    }
  },
  {
    id: "Q16", topic: "SQL", text: "A query calculates total sales by region. Some regions have no matching sales rows after a LEFT JOIN, and the report should display 0 instead of NULL for the total. Which expression is suitable?",
    options: {
      A: "NULLIF(SUM(SalesAmount), 0)",
      B: "COALESCE(SUM(SalesAmount), 0)",
      C: "CONCAT(SUM(SalesAmount), 0)",
      D: "COUNT(SalesAmount, 0)"
    }
  },

  // PYTHON / PANDAS — 4 questions
  {
    id: "Q17", topic: "Python / Pandas", text: "A DataFrame df contains Region and Sales columns. The analyst wants total sales for each region. Which Pandas expression is correct?",
    options: {
      A: 'df["Region"].sum("Sales")',
      B: 'df.groupby("Sales")["Region"].count()',
      C: 'df.groupby("Region")["Sales"].sum()',
      D: 'df["Sales"].unique("Region")'
    }
  },
  {
    id: "Q18", topic: "Python / Pandas", text: "An analyst wants to keep only rows where Sales is greater than 1,000 and display only Region and Sales. Which Pandas statement is correct?",
    options: {
      A: 'df.loc[df["Sales"] > 1000, ["Region", "Sales"]]',
      B: 'df.groupby("Sales")["Region"]',
      C: 'df["Sales"].dropna(["Region"] > 1000)',
      D: 'df.loc[["Region", "Sales"] > 1000]'
    }
  },
  {
    id: "Q19", topic: "Python / Pandas", text: "The Age column contains missing values. The analyst wants to replace missing ages with the median age because the data contains some unusually high ages. Which expression is appropriate?",
    options: {
      A: 'df["Age"].dropna()',
      B: 'df["Age"].fillna(df["Age"].mean())',
      C: 'df["Age"].isna().sum()',
      D: 'df["Age"].fillna(df["Age"].median())'
    }
  },
  {
    id: "Q20", topic: "Python / Pandas", text: "A customer DataFrame and an orders DataFrame both contain CustomerID. The analyst needs all customers, including those with no orders, with order details where available. Which operation is correct?",
    options: {
      A: 'pd.concat([customers, orders])',
      B: 'pd.merge(customers, orders, on="CustomerID", how="left")',
      C: 'customers.join(orders, how="inner")',
      D: 'pd.pivot_table(customers, orders, on="CustomerID")'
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
let backendQueue = Promise.resolve();
let cameraPanelNode = null;
let cameraConsentInput = null;
let cameraEnableButton = null;
let cameraVideoNode = null;
let cameraStatusNode = null;
let cameraStream = null;
let faceDetector = null;
let cameraReady = false;
let faceDetectionTimer = null;
let faceDetectionBusy = false;
let snapshotTimer = null;
let cameraSlots = new Set();
let cameraFaceState = "UNKNOWN";
let noFaceSamples = 0;
let multipleFaceSamples = 0;
let cameraTrackHandlersAttached = false;
let pythonEditorFrame = null;
let pythonEditorStatusNode = null;
let pythonDraftTimer = null;
let pythonLatestCode = "";
let pythonLastSavedCode = null;
let pythonLatestExecutionResult = null;
let pythonRunSavePromise = null;
let pythonEditorReady = false;
let pythonInitialCode = "";
let pythonAssessmentRendered = false;
let sqlQueryInput = null;
let sqlOutputInput = null;
let sqlStatusNode = null;
let sqlDraftQuery = "";
let sqlDraftOutput = "";
let sqlLastSavedQuery = null;
let sqlLastSavedOutput = null;
let sqlSavePromise = null;
let sqlAssessmentRendered = false;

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
  const executeRequest = () => new Promise((resolve, reject) => {
    const requestId = createRequestId();
    const payload = Object.assign({}, data, { requestId });
    const timeout = setTimeout(() => {
      if (pendingRequest && pendingRequest.requestId === requestId) pendingRequest = null;
      reject(new Error("The server did not respond in time. Check your connection and try again."));
    }, 45000);

    pendingRequest = { requestId, resolve, reject, timeout };
    apiPayload.value = JSON.stringify(payload);
    apiForm.action = API_URL;
    try {
      apiForm.submit();
    } catch (error) {
      clearTimeout(timeout);
      if (pendingRequest && pendingRequest.requestId === requestId) pendingRequest = null;
      reject(error);
    }
  });

  const queued = backendQueue.then(executeRequest, executeRequest);
  backendQueue = queued.catch(() => undefined);
  return queued;
}

window.addEventListener("message", event => {
  if (pythonEditorFrame && event.source === pythonEditorFrame.contentWindow) {
    let expectedOrigin = "";
    try { expectedOrigin = new URL(pythonEditorFrame.src).origin; } catch (error) { return; }
    if (event.origin !== expectedOrigin) return;
    handleOneCompilerMessage(event.data);
    return;
  }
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
  sqlDraftQuery = data.sqlState && typeof data.sqlState.sqlQuery === "string" ? data.sqlState.sqlQuery : "";
  sqlDraftOutput = data.sqlState && typeof data.sqlState.sqlOutput === "string" ? data.sqlState.sqlOutput : "";
  sqlLastSavedQuery = sqlDraftQuery;
  sqlLastSavedOutput = sqlDraftOutput;
  sqlAssessmentRendered = false;
  pythonInitialCode = data.pythonState && typeof data.pythonState.pythonCode === "string"
    ? data.pythonState.pythonCode : buildPythonStarterCode();
  pythonLatestCode = pythonInitialCode;
  pythonLastSavedCode = pythonInitialCode;
  pythonLatestExecutionResult = null;
  pythonEditorReady = false;
  pythonAssessmentRendered = false;

  sessionState = {
    candidateId: data.candidateId,
    sessionToken: data.sessionToken || (getSavedSession() || {}).sessionToken,
    candidateName: data.candidateName,
    sessionId: data.sessionId,
    deadline: data.deadline,
    function2DatasetCsv: String(data.function2DatasetCsv || ""),
    function2SampleCsv: String(data.function2SampleCsv || ""),
    function2RowCount: Number(data.function2RowCount || 0),
    localDeadline: Number.isFinite(Number(data.remainingMs))
      ? Date.now() + Number(data.remainingMs)
      : new Date(data.deadline).getTime()
  };

  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.textContent = "Welcome, " + sessionState.candidateName;
  sessionMessage.textContent = (restored ? "Your previous session has been restored." : "Your assessment has started.") + " Session ID: " + sessionState.sessionId;

  renderCurrentQuestion();
  if (cameraPanelNode && cameraPanelNode.parentElement !== assessmentSection) {
    assessmentSection.insertBefore(cameraPanelNode, assessmentArea);
  }
  if (cameraConsentInput) cameraConsentInput.closest("label").hidden = true;
  if (cameraEnableButton) cameraEnableButton.hidden = true;
  startCountdown(sessionState.localDeadline);
  updateSaveStatus("All answers saved", "success");
  startCameraMonitoring(data, restored).catch(error => setCameraStatus("Camera monitoring issue: " + error.message, "warning"));
}

function renderCurrentQuestion() {
  if (!sessionState || isCompleted) return;
  pythonAssessmentRendered = false;
  sqlAssessmentRendered = false;
  const q = QUESTIONS[currentQuestionIndex];
  assessmentArea.replaceChildren();

  const topRow = document.createElement("div");
  topRow.className = "mcq-top-row";
  const number = document.createElement("div");
  number.className = "question-count";
  number.textContent = "Question " + (currentQuestionIndex + 1) + " of " + QUESTIONS.length + " · 2 marks";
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
  submit.textContent = "Review answers";
  submit.disabled = isSubmitting;
  submit.addEventListener("click", () => showReviewSummary());

  const saveStatus = document.createElement("p");
  saveStatus.id = "answerSaveStatus";
  saveStatus.className = "save-status";
  saveStatusNode = saveStatus;

  nav.append(previous, next);
  assessmentArea.append(topRow, progress, questionText, optionsWrap, saveStatus, nav, submit);
  updateSaveStatus("All answers saved", "success");
}

function showReviewSummary() {
  pythonAssessmentRendered = false;
  sqlAssessmentRendered = false;
  const answered = QUESTIONS.filter(q => Boolean(answers[q.id])).length;
  const unanswered = QUESTIONS.length - answered;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Review your answers";
  const intro = document.createElement("p");
  intro.className = "review-intro";
  intro.textContent = unanswered
    ? answered + " of " + QUESTIONS.length + " answered. " + unanswered + " question(s) are unanswered. You can edit them before submitting."
    : "All " + QUESTIONS.length + " questions have an answer. Review them before submitting. MCQ total: 40 marks.";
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
  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "submit-button";
  continueButton.textContent = "Continue to SQL assessment";
  continueButton.disabled = isSubmitting;
  continueButton.addEventListener("click", () => renderSqlSection());
  actions.append(back, continueButton);
  assessmentArea.appendChild(actions);
  updateSaveStatus("Answers are saved automatically when you select an option.", "success");
}

function setSqlStatus(message, kind = "normal") {
  if (!sqlStatusNode) return;
  sqlStatusNode.textContent = message;
  sqlStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function renderSqlSection() {
  if (!sessionState || isCompleted) return;
  sqlAssessmentRendered = true;
  pythonAssessmentRendered = false;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Section 2 – SQL Coding Task: Stock Investment Report";

  const marks = document.createElement("p");
  marks.className = "sql-marks";
  marks.textContent = "Total: 30 marks | Beginner level | One SQL query";

  const scenario = document.createElement("p");
  scenario.className = "sql-question-text";
  scenario.textContent = "A stock investment company wants to view the investments made by its customers. Using the existing Stock Market database, write one SQL query using the investors, portfolios, holdings, and companies tables to generate a Stock Investment Report showing the investor's name, portfolio name, stock ticker, company name, number of shares held, and average cost per share. Also calculate the total investment amount for each stock by multiplying the number of shares by the average cost per share and round the result to two decimal places. Display the report in ascending order of investor name and stock ticker.";

  const note = document.createElement("p");
  note.className = "sql-note";
  note.textContent = "Use the built-in Stock Market database in the MySQL Playground. Do not create or insert the database tables.";

  const playground = document.createElement("a");
  playground.href = "https://compilebytes.com/tools/mysql";
  playground.target = "_blank";
  playground.rel = "noopener noreferrer";
  playground.className = "sql-playground-link";
  playground.textContent = "Open MySQL Playground";

  const columnsTitle = document.createElement("h4");
  columnsTitle.className = "sql-subheading";
  columnsTitle.textContent = "Required output columns";

  const columns = document.createElement("p");
  columns.className = "sql-column-list";
  columns.textContent = "investor_name, portfolio_name, ticker, company_name, shares_held, avg_cost_basis, total_investment";

  const sampleTitle = document.createElement("h4");
  sampleTitle.className = "sql-subheading";
  sampleTitle.textContent = "Sample expected output (4 sample records only)";

  const sampleWrap = document.createElement("div");
  sampleWrap.className = "sql-sample-table-wrap";
  const sampleTable = document.createElement("table");
  sampleTable.className = "sql-sample-table";
  const sampleHeaders = ["investor_name", "portfolio_name", "ticker", "company_name", "shares_held", "avg_cost_basis", "total_investment"];
  const sampleRows = [
    ["Alice Trader", "Alice Growth Portfolio", "AAPL", "Apple Inc.", "15", "210.50", "3157.50"],
    ["Alice Trader", "Alice Growth Portfolio", "MSFT", "Microsoft Corp.", "8", "400.20", "3201.60"],
    ["Alice Trader", "Alice Growth Portfolio", "NVDA", "NVIDIA Corp.", "20", "125.80", "2516.00"],
    ["Bob Warren", "Bob Value Picks", "AAPL", "Apple Inc.", "50", "185.40", "9270.00"]
  ];
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  sampleHeaders.forEach(value => {
    const th = document.createElement("th");
    th.textContent = value;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  const tbody = document.createElement("tbody");
  sampleRows.forEach(row => {
    const tr = document.createElement("tr");
    row.forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  sampleTable.append(thead, tbody);
  sampleWrap.appendChild(sampleTable);

  const sampleInstruction = document.createElement("p");
  sampleInstruction.className = "sql-note";
  sampleInstruction.textContent = "The table above shows only four sample records. Your query must return all matching stock holdings from the database. When copying results, include the column headings and all records, but do not include execution messages.";

  const queryLabel = document.createElement("label");
  queryLabel.className = "sql-input-label";
  queryLabel.setAttribute("for", "stockSqlQuery");
  queryLabel.textContent = "Paste your SQL query";
  sqlQueryInput = document.createElement("textarea");
  sqlQueryInput.id = "stockSqlQuery";
  sqlQueryInput.className = "sql-textarea";
  sqlQueryInput.rows = 8;
  sqlQueryInput.placeholder = "Paste the SELECT query you executed in the MySQL Playground.";
  sqlQueryInput.value = sqlDraftQuery;
  sqlQueryInput.addEventListener("input", () => { sqlDraftQuery = sqlQueryInput.value; });

  const outputLabel = document.createElement("label");
  outputLabel.className = "sql-input-label";
  outputLabel.setAttribute("for", "stockSqlOutput");
  outputLabel.textContent = "Paste the complete query output (include column headings)";
  sqlOutputInput = document.createElement("textarea");
  sqlOutputInput.id = "stockSqlOutput";
  sqlOutputInput.className = "sql-textarea sql-output-textarea";
  sqlOutputInput.rows = 10;
  sqlOutputInput.placeholder = "Copy the complete result grid from the MySQL Playground and paste it here. Include all 9 records and the column headings.";
  sqlOutputInput.value = sqlDraftOutput;
  sqlOutputInput.addEventListener("input", () => { sqlDraftOutput = sqlOutputInput.value; });

  const status = document.createElement("p");
  status.className = "save-status";
  status.setAttribute("role", "status");
  sqlStatusNode = status;
  status.textContent = sqlLastSavedQuery !== null ? "Previously saved SQL work restored." : "Paste your query and its complete output, then save.";

  const buttons = document.createElement("div");
  buttons.className = "review-actions sql-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "Back to MCQ review";
  back.disabled = isSubmitting;
  back.addEventListener("click", async () => {
    try {
      await flushSqlSubmission();
      showReviewSummary();
    } catch (error) {
      setSqlStatus("SQL work could not be saved. Please try again. " + error.message, "error");
    }
  });

  const save = document.createElement("button");
  save.type = "button";
  save.className = "secondary-button";
  save.textContent = "Save SQL Answer";
  save.disabled = isSubmitting;
  save.addEventListener("click", async () => {
    try {
      save.disabled = true;
      const result = await saveSqlSubmissionNow();
      setSqlStatus(result.message || "SQL query and output saved successfully.", "success");
    } catch (error) {
      setSqlStatus("SQL save failed: " + error.message, "error");
    } finally {
      save.disabled = isSubmitting;
    }
  });

  const next = document.createElement("button");
  next.type = "button";
  next.className = "submit-button";
  next.textContent = "Continue to Python coding";
  next.disabled = isSubmitting;
  next.addEventListener("click", async () => {
    try {
      next.disabled = true;
      await flushSqlSubmission();
      renderPythonSection();
    } catch (error) {
      setSqlStatus("SQL work could not be saved. Please try again. " + error.message, "error");
    } finally {
      next.disabled = isSubmitting;
    }
  });
  buttons.append(back, save, next);

  assessmentArea.append(heading, marks, scenario, note, playground, columnsTitle, columns,
    sampleTitle, sampleWrap, sampleInstruction, queryLabel, sqlQueryInput,
    outputLabel, sqlOutputInput, status, buttons);
}

async function saveSqlSubmissionNow() {
  if (!sessionState || isCompleted) return { ok: false, message: "Assessment session is not active." };
  if (sqlSavePromise) return sqlSavePromise;
  sqlDraftQuery = sqlQueryInput ? sqlQueryInput.value : sqlDraftQuery;
  sqlDraftOutput = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  const query = sqlDraftQuery;
  const output = sqlDraftOutput;
  sqlSavePromise = callBackend({
    action: "saveSqlSubmission",
    candidateId: sessionState.candidateId,
    sessionToken: sessionState.sessionToken,
    sqlQuery: query,
    sqlOutput: output
  }).then(result => {
    if (!result.ok) {
      if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") showCompleted(result);
      throw new Error(result.message || "SQL submission could not be saved.");
    }
    sqlLastSavedQuery = query;
    sqlLastSavedOutput = output;
    return result;
  }).finally(() => { sqlSavePromise = null; });
  return sqlSavePromise;
}

async function flushSqlSubmission() {
  const query = sqlQueryInput ? sqlQueryInput.value : sqlDraftQuery;
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  sqlDraftQuery = query;
  sqlDraftOutput = output;
  if (query === sqlLastSavedQuery && output === sqlLastSavedOutput) return true;
  if (!query.trim() && !output.trim() && sqlLastSavedQuery === null) return true;
  const result = await saveSqlSubmissionNow();
  if (result.ok === false) return false;
  return true;
}

function setPythonStatus(message, kind = "normal") {
  if (!pythonEditorStatusNode) return;
  pythonEditorStatusNode.textContent = message;
  pythonEditorStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function buildPythonRunnerCode() {
  return [
    "from pathlib import Path",
    "import runpy",
    "import sys",
    "",
    "solution = Path('solution.py')",
    "if not solution.exists():",
    "    raise FileNotFoundError('Please write your answer in solution.py.')",
    "runpy.run_path(str(solution), run_name='__main__')",
    "output_file = Path('submission.csv')",
    "if not output_file.exists():",
    "    raise FileNotFoundError('Your code must create submission.csv.')",
    "print('\\n__SUBMISSION_CSV_START__')",
    "print(output_file.read_text(encoding='utf-8'), end='')",
    "if not output_file.read_text(encoding='utf-8').endswith('\\n'):",
    "    print()",
    "print('__SUBMISSION_CSV_END__')",
    ""
  ].join("\n");
}

function buildPythonStarterCode() {
  return [
    "import pandas as pd",
    "",
    "# Read the supplied public dataset",
    "df = pd.read_csv('dataset/dataset.csv')",
    "",
    "# TODO 1: Calculate Total_Sales for each row's Category.",
    "# TODO 2: Calculate Running_Total within each Category, in the original row order.",
    "# TODO 3: Create a DataFrame named submission with exactly these columns:",
    "#         ID, Total_Sales, Running_Total",
    "submission = pd.DataFrame()  # Replace this with your completed result.",
    "",
    "# This must remain the last line of your solution.py file.",
    "submission.to_csv('submission.csv', index=False)",
    ""
  ].join("\n");
}

function extractPythonCodeFromFiles(files) {
  if (!Array.isArray(files)) return null;
  const file = files.find(item => {
    const name = String(item && (item.name || item.path || item.fileName) || "").replace(/\\/g, "/");
    return name === "solution.py" || name.endsWith("/solution.py");
  });
  if (!file) return null;
  if (typeof file.content === "string") return file.content;
  if (typeof file.code === "string") return file.code;
  return null;
}

function populatePythonAssessmentFiles() {
  if (!pythonEditorFrame || !pythonEditorFrame.contentWindow || isCompleted) return;
  const savedCode = pythonInitialCode;
  if (!sessionState.function2DatasetCsv || !sessionState.function2SampleCsv || !sessionState.function2RowCount) {
    setPythonStatus("The official Function-2 dataset could not be loaded from the assessment server. Please contact the administrator.", "error");
    return;
  }
  const files = [
    { name: "main.py", content: buildPythonRunnerCode() },
    { name: "solution.py", content: savedCode },
    { name: "dataset/dataset.csv", content: sessionState.function2DatasetCsv },
    { name: "dataset/sample_submission.csv", content: sessionState.function2SampleCsv }
  ];
  pythonEditorFrame.contentWindow.postMessage({
    eventType: "populateCode",
    language: "python",
    files: files
  }, "*");
  pythonLatestCode = savedCode;
  pythonEditorReady = true;
  setPythonStatus("Python workspace loaded. Write your solution in solution.py; dataset files are included.", "success");
}

function schedulePythonDraftSave(code) {
  if (!sessionState || isCompleted || isSubmitting) return;
  pythonLatestCode = String(code == null ? "" : code);
  pythonInitialCode = pythonLatestCode;
  if (pythonDraftTimer) clearTimeout(pythonDraftTimer);
  setPythonStatus("Code changed. Saving your latest draft…");
  pythonDraftTimer = setTimeout(() => {
    pythonDraftTimer = null;
    savePythonDraftNow(pythonLatestCode).catch(error => setPythonStatus("Draft save failed: " + error.message, "error"));
  }, 1300);
}

async function savePythonDraftNow(code) {
  if (!sessionState || isCompleted) return true;
  const snapshot = String(code == null ? "" : code);
  if (snapshot === pythonLastSavedCode) return true;
  const result = await callBackend({
    action: "savePythonDraft",
    candidateId: sessionState.candidateId,
    sessionToken: sessionState.sessionToken,
    pythonCode: snapshot
  });
  if (!result.ok) {
    if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
      showCompleted(result);
      return false;
    }
    throw new Error(result.message || "Python draft could not be saved.");
  }
  pythonLastSavedCode = snapshot;
  setPythonStatus("Latest source code saved securely as your candidate .py file.", "success");
  return true;
}

async function flushPythonDraft() {
  if (pythonDraftTimer) {
    clearTimeout(pythonDraftTimer);
    pythonDraftTimer = null;
  }
  if (pythonRunSavePromise) {
    await pythonRunSavePromise;
  }
  return savePythonDraftNow(pythonLatestCode);
}

async function savePythonExecution(code, result) {
  if (!sessionState || isCompleted) return;
  const snapshot = String(code == null ? "" : code);
  const stdout = String(result && result.stdout != null ? result.stdout : "");
  const stderr = String(result && (result.stderr || result.error) != null ? (result.stderr || result.error) : "");
  let exitCode = null;
  if (result && result.exitCode != null && Number.isFinite(Number(result.exitCode))) exitCode = Number(result.exitCode);
  else if (result && result.code != null && Number.isFinite(Number(result.code))) exitCode = Number(result.code);

  const thisRunPromise = (async () => {
    const response = await callBackend({
      action: "savePythonRun",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      pythonCode: snapshot,
      stdout: stdout,
      stderr: stderr,
      exitCode: exitCode
    });
    if (!response.ok) {
      if (response.completed || response.code === "TIME_EXPIRED" || response.code === "ALREADY_SUBMITTED") {
        showCompleted(response);
        return false;
      }
      throw new Error(response.message || "Python run could not be saved.");
    }
    pythonLastSavedCode = snapshot;
    // Do not overwrite a newer edit that arrived while this Run was being saved.
    const isSaved = response.runStatus === "RUN_SAVED";
    setPythonStatus(response.message || (isSaved ? "Source .py and submission.csv saved." : "Run saved, but output needs attention."), isSaved ? "success" : "error");
    return true;
  })();
  pythonRunSavePromise = thisRunPromise;

  try { return await thisRunPromise; }
  finally {
    if (pythonRunSavePromise === thisRunPromise) pythonRunSavePromise = null;
  }
}

function handleOneCompilerMessage(data) {
  if (!data || typeof data !== "object" || !data.language || !Array.isArray(data.files) || isCompleted) return;
  const code = extractPythonCodeFromFiles(data.files);
  if (code !== null) schedulePythonDraftSave(code);

  if (data.result && typeof data.result.stdout === "string") {
    const executedCode = code !== null ? code : pythonLatestCode;
    pythonLatestExecutionResult = data.result;
    if (pythonDraftTimer) {
      clearTimeout(pythonDraftTimer);
      pythonDraftTimer = null;
    }
    setPythonStatus("Run completed. Saving the exact code and output…");
    savePythonExecution(executedCode, data.result).catch(error => setPythonStatus("Run save failed: " + error.message, "error"));
  }
}

function renderPythonSection() {
  if (!sessionState || isCompleted) return;
  sqlAssessmentRendered = false;
  pythonAssessmentRendered = true;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Section 3 – Python Pandas Coding Task (Function-2)";
  const intro = document.createElement("p");
  intro.textContent = "Total: 30 marks (15 marks for a completely correct Total_Sales column and 15 marks for a completely correct Running_Total column). Calculate both values for every record, preserve the original dataset order (ascending ID), and submit one row per input record.";
  const instructions = document.createElement("ol");
  [
    "Write your solution in solution.py. The portal saves your source as a candidate-specific .py file in the assessment team Drive.",
    "Read the supplied file using: pd.read_csv('dataset/dataset.csv').",
    "Create submission.csv with exactly " + String(sessionState.function2RowCount || 50) + " data rows and columns: ID, Total_Sales, Running_Total.",
    "Keep submission.to_csv('submission.csv', index=False) as the last line of solution.py.",
    "Click Run and wait for confirmation that your .py source and submission.csv output have been saved. The public sample_submission.csv is included for reference."
  ].forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    instructions.appendChild(item);
  });

  const workspace = document.createElement("div");
  workspace.className = "python-workspace";
  const label = document.createElement("h4");
  label.textContent = "Python coding workspace";
  pythonEditorFrame = document.createElement("iframe");
  pythonEditorFrame.id = "oneCompilerPythonEditor";
  pythonEditorFrame.title = "Python coding workspace";
  pythonEditorFrame.src = "https://onecompiler.org/embed/python?codeChangeEvent=true&listenToEvents=true&hideLanguageSelection=true&hideNew=true&hideTitle=true";
  pythonEditorFrame.loading = "eager";
  pythonEditorFrame.setAttribute("allowfullscreen", "allowfullscreen");
  pythonEditorFrame.style.width = "100%";
  pythonEditorFrame.style.minHeight = "540px";
  pythonEditorFrame.style.border = "1px solid #cbd5e1";
  pythonEditorFrame.style.borderRadius = "12px";
  pythonEditorFrame.addEventListener("load", () => setTimeout(populatePythonAssessmentFiles, 1800));

  pythonEditorStatusNode = document.createElement("p");
  pythonEditorStatusNode.className = "save-status";
  pythonEditorStatusNode.setAttribute("role", "status");
  pythonEditorStatusNode.textContent = "Loading Python workspace…";
  workspace.append(label, pythonEditorFrame, pythonEditorStatusNode);

  const buttons = document.createElement("div");
  buttons.className = "review-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "Back to SQL section";
  back.disabled = isSubmitting;
  back.addEventListener("click", async () => {
    try {
      const saved = await flushPythonDraft();
      if (saved === false || isCompleted) return;
      pythonEditorFrame = null;
      renderSqlSection();
    } catch (error) {
      setPythonStatus("Could not save your latest code. Please stay on this section and retry. " + error.message, "error");
    }
  });
  const submit = document.createElement("button");
  submit.type = "button";
  submit.className = "submit-button";
  submit.textContent = "Submit assessment";
  submit.disabled = isSubmitting;
  submit.addEventListener("click", () => submitAssessment(false));
  buttons.append(back, submit);

  assessmentArea.append(heading, intro, instructions, workspace, buttons);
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
  const submittingText = automatic ? "Time is up. Saving and submitting your answers…" : "Saving and submitting your answers…";
  if (pythonAssessmentRendered) {
    setPythonStatus(submittingText);
    if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "none";
  } else if (sqlAssessmentRendered) {
    setSqlStatus(submittingText);
  } else {
    updateSaveStatus(submittingText);
  }
  try {
    const saved = await flushAnswers();
    if (saved === false || isCompleted) return;
    const sqlSaved = await flushSqlSubmission();
    if (sqlSaved === false || isCompleted) return;
    const pythonSaved = await flushPythonDraft();
    if (pythonSaved === false || isCompleted) return;

    const result = await callBackend({
      action: "submitAssessment",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      auto: Boolean(automatic)
    });

    if (!result.ok) throw new Error(result.message || "Submission could not be completed.");
    showCompleted(result);
  } catch (error) {
    const message = "Submission issue: " + error.message + ". Your previously saved work remains on the server.";
    if (pythonAssessmentRendered) {
      setPythonStatus(message, "error");
      if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "auto";
    } else if (sqlAssessmentRendered) {
      setSqlStatus(message, "error");
    } else {
      updateSaveStatus(message, "error");
    }
  } finally {
    isSubmitting = false;
    if (!isCompleted && pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "auto";
  }
}

function showCompleted(result) {
  if (timerInterval) clearInterval(timerInterval);
  if (pythonDraftTimer) clearTimeout(pythonDraftTimer);
  pythonDraftTimer = null;
  isCompleted = true;
  pythonEditorFrame = null;
  stopCameraMonitoring(true);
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
  const mcqMaximum = Number(result.scoreMax || 40);
  score.textContent = "MCQ score: " + (Number(result.score || 0)) + " / " + mcqMaximum;
  const sqlScore = document.createElement("p");
  sqlScore.className = "final-score";
  sqlScore.textContent = "SQL score: " + Number(result.sqlScore || 0) + " / 30";
  const sqlFeedback = document.createElement("p");
  sqlFeedback.textContent = result.sqlFeedback || (result.sqlStatus === "NOT_ATTEMPTED" ? "SQL task was not attempted." : "SQL evaluation status: " + (result.sqlStatus || "PENDING"));
  const pythonScore = document.createElement("p");
  pythonScore.className = "final-score";
  pythonScore.textContent = "Python score: " + Number(result.pythonScore || 0) + " / 30";
  const totalScore = document.createElement("p");
  totalScore.className = "final-score";
  const combinedScore = result.totalScore == null
    ? Number(result.score || 0) + Number(result.sqlScore || 0) + Number(result.pythonScore || 0)
    : Number(result.totalScore || 0);
  const totalMaximum = Number(result.totalMax || 100);
  totalScore.textContent = "Total score: " + combinedScore + " / " + totalMaximum;
  const pythonFeedback = document.createElement("p");
  pythonFeedback.textContent = result.pythonFeedback || (result.pythonStatus === "NOT_RUN" ? "Python task was not run before submission." : "Python evaluation status: " + (result.pythonStatus || "PENDING"));
  const note = document.createElement("p");
  note.textContent = "Your responses have been recorded. You cannot start another attempt with this candidate ID.";
  card.append(title, score, sqlScore, sqlFeedback, pythonScore, totalScore, pythonFeedback, note);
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
  if (!cameraReady || !cameraStream || !faceDetector) {
    showStatus("Please accept the camera notice and enable your camera before logging in.", "error");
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
  if (!cameraReady || !cameraStream || !faceDetector) {
    showStatus("Enable your camera to restore the existing assessment session.", "normal");
    return;
  }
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

function setCameraStatus(message, kind = "normal") {
  if (!cameraStatusNode) return;
  cameraStatusNode.textContent = message;
  cameraStatusNode.dataset.state = kind;
}

function makeCameraElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function initializeCameraPanel() {
  if (!loginSection || !loginForm) return;
  cameraPanelNode = makeCameraElement("section", "camera-panel");
  const heading = makeCameraElement("h3", "camera-panel-title", "Camera monitoring and consent");
  const notice = makeCameraElement("p", "camera-notice",
    "This pilot uses your webcam during the assessment. One photo is saved when the test starts and then every 5 minutes. Face presence and face count are checked on this device. Photos are uploaded to the assessment team's Google Drive for review. The face-detection library may send technical usage/performance metrics to its provider, but the video frames used for face detection are processed on this device. Camera alerts do not automatically stop your test. This pilot does not identify a person's identity.");
  const consentLabel = makeCameraElement("label", "camera-consent-label");
  cameraConsentInput = document.createElement("input");
  cameraConsentInput.type = "checkbox";
  cameraConsentInput.id = "cameraConsent";
  const consentText = makeCameraElement("span", "", "I have read the notice and consent to webcam monitoring for this assessment.");
  consentLabel.append(cameraConsentInput, consentText);

  cameraEnableButton = makeCameraElement("button", "camera-enable-button", "Enable camera and check readiness");
  cameraEnableButton.type = "button";
  cameraVideoNode = document.createElement("video");
  cameraVideoNode.className = "camera-preview";
  cameraVideoNode.autoplay = true;
  cameraVideoNode.playsInline = true;
  cameraVideoNode.muted = true;
  cameraVideoNode.setAttribute("aria-label", "Your webcam preview");
  cameraStatusNode = makeCameraElement("p", "camera-status", "Camera is not enabled.");
  cameraPanelNode.append(heading, notice, consentLabel, cameraEnableButton, cameraVideoNode, cameraStatusNode);
  loginSection.insertBefore(cameraPanelNode, loginForm);
  loginButton.disabled = true;
  cameraEnableButton.addEventListener("click", enableCameraAndDetector);
  const saved = getSavedSession();
  if (saved) {
    showStatus("An existing attempt was found. Enable the camera to resume it; do not request a new login.", "normal");
  } else {
    showStatus("Please enable your camera before candidate login.", "normal");
  }
}

async function enableCameraAndDetector() {
  if (!cameraConsentInput.checked) {
    setCameraStatus("Please tick the consent checkbox before enabling the camera.", "warning");
    return;
  }
  cameraEnableButton.disabled = true;
  setCameraStatus("Requesting camera permission…");
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("This browser does not support webcam access. Use an updated Chrome or Edge browser over HTTPS.");
    }
    if (!cameraStream) {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }
      });
      cameraVideoNode.srcObject = cameraStream;
      await cameraVideoNode.play();
      attachCameraTrackEvents();
    }
    setCameraStatus("Loading on-device face detector…");
    if (!faceDetector) {
      const visionModule = await import(MEDIAPIPE_BUNDLE_URL);
      const FaceDetector = visionModule.FaceDetector;
      if (!FaceDetector) throw new Error("The face detector module could not be loaded.");
      faceDetector = await FaceDetector.createFromOptions({
        baseOptions: { modelAssetPath: FACE_MODEL_URL, delegate: "CPU" },
        runningMode: "VIDEO",
        minDetectionConfidence: 0.55
      });
    }
    cameraReady = true;
    setCameraStatus("Camera and face detector are ready. You can continue.", "success");
    const saved = getSavedSession();
    if (saved) {
      await restoreSession();
    } else {
      loginButton.disabled = false;
    }
  } catch (error) {
    cameraReady = false;
    setCameraStatus(error.message || "Camera setup failed. Please retry.", "warning");
    loginButton.disabled = true;
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
      cameraTrackHandlersAttached = false;
      cameraVideoNode.srcObject = null;
    }
  } finally {
    cameraEnableButton.disabled = false;
  }
}

function attachCameraTrackEvents() {
  if (!cameraStream || cameraTrackHandlersAttached) return;
  cameraTrackHandlersAttached = true;
  const track = cameraStream.getVideoTracks()[0];
  if (!track) return;
  track.addEventListener("ended", () => {
    cameraReady = false;
    setCameraStatus("Camera interrupted. The assessment will continue, and an alert has been recorded.", "warning");
    logCameraEvent("CAMERA_INTERRUPTED", "Video track ended or camera was disconnected.");
  });
  track.addEventListener("mute", () => {
    setCameraStatus("Camera temporarily unavailable. Please check the camera.", "warning");
    logCameraEvent("CAMERA_INTERRUPTED", "Video track became muted.");
  });
  track.addEventListener("unmute", () => {
    setCameraStatus("Camera feed restored.", "success");
    logCameraEvent("CAMERA_RESTORED", "Video track resumed.");
  });
}

function buildCameraPhotoDataUrl() {
  if (!cameraVideoNode || cameraVideoNode.readyState < 2 || !cameraVideoNode.videoWidth) {
    throw new Error("Camera preview is not ready.");
  }
  const maxWidth = 480;
  const ratio = Math.min(1, maxWidth / cameraVideoNode.videoWidth);
  const width = Math.max(1, Math.round(cameraVideoNode.videoWidth * ratio));
  const height = Math.max(1, Math.round(cameraVideoNode.videoHeight * ratio));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: false });
  context.drawImage(cameraVideoNode, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.58);
}

async function uploadCameraPhoto(captureType, slot) {
  if (!sessionState || isCompleted || !cameraReady) return false;
  try {
    const dataUrl = buildCameraPhotoDataUrl();
    setCameraStatus(slot === 0 ? "Saving your initial camera photo…" : "Saving scheduled camera photo…");
    const result = await callBackend({
      action: "uploadCameraPhoto",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      captureType: captureType,
      photoSlot: slot,
      dataUrl: dataUrl
    });
    if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") {
      showCompleted(result);
      return false;
    }
    if (!result.ok) throw new Error(result.message || "Camera photo could not be saved.");
    if (Array.isArray(result.cameraSlots)) cameraSlots = new Set(result.cameraSlots.map(Number));
    else cameraSlots.add(slot);
    setCameraStatus("Camera active. Last photo saved at " + new Date(result.capturedAt || Date.now()).toLocaleTimeString() + ".", "success");
    return true;
  } catch (error) {
    setCameraStatus("Camera photo upload failed: " + error.message, "warning");
    return false;
  }
}

async function logCameraEvent(eventType, details) {
  if (!sessionState || isCompleted) return;
  try {
    await callBackend({
      action: "logCameraEvent",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken,
      eventType: eventType,
      details: details || ""
    });
  } catch (error) {
    setCameraStatus("Could not record a camera alert. " + error.message, "warning");
  }
}

function startFaceDetectionLoop() {
  if (faceDetectionTimer) clearInterval(faceDetectionTimer);
  faceDetectionTimer = setInterval(async () => {
    if (!cameraReady || !faceDetector || !cameraVideoNode || cameraVideoNode.readyState < 2 || faceDetectionBusy || isCompleted) return;
    faceDetectionBusy = true;
    try {
      const result = faceDetector.detectForVideo(cameraVideoNode, performance.now());
      const count = result && Array.isArray(result.detections) ? result.detections.length : 0;
      if (count === 0) {
        noFaceSamples++;
        multipleFaceSamples = 0;
        if (noFaceSamples >= 3 && cameraFaceState !== "NO_FACE") {
          cameraFaceState = "NO_FACE";
          setCameraStatus("Alert: no face detected. Your assessment continues.", "warning");
          logCameraEvent("NO_FACE", "No face detected in three consecutive checks.");
        }
      } else if (count >= 2) {
        multipleFaceSamples++;
        noFaceSamples = 0;
        if (multipleFaceSamples >= 2 && cameraFaceState !== "MULTIPLE_FACES") {
          cameraFaceState = "MULTIPLE_FACES";
          setCameraStatus("Alert: multiple faces detected. Your assessment continues.", "warning");
          logCameraEvent("MULTIPLE_FACES", "Detected " + count + " faces in consecutive checks.");
        }
      } else {
        noFaceSamples = 0;
        multipleFaceSamples = 0;
        if (cameraFaceState === "NO_FACE" || cameraFaceState === "MULTIPLE_FACES") {
          cameraFaceState = "ONE_FACE";
          setCameraStatus("One face detected. Camera monitoring is active.", "success");
          logCameraEvent("FACE_VISIBLE_AGAIN", "A single face is visible again.");
        } else {
          cameraFaceState = "ONE_FACE";
          if (!cameraStatusNode.dataset.state || cameraStatusNode.dataset.state === "normal") {
            setCameraStatus("One face detected. Camera monitoring is active.", "success");
          }
        }
      }
    } catch (error) {
      setCameraStatus("Face detection temporarily unavailable. Your assessment continues.", "warning");
      logCameraEvent("FACE_DETECTOR_ERROR", "Face detector raised an error.");
    } finally {
      faceDetectionBusy = false;
    }
  }, 1800);
}

function scheduleNextCameraSnapshot(startMs, deadlineMs) {
  if (snapshotTimer) clearTimeout(snapshotTimer);
  if (isCompleted || !sessionState) return;
  const intervalMs = CAMERA_INTERVAL_MINUTES * 60 * 1000;
  const maxSlot = Math.floor((deadlineMs - startMs - 1) / intervalMs);
  let missing = [];
  for (let slot = 1; slot <= maxSlot; slot++) {
    if (!cameraSlots.has(slot)) missing.push(slot);
  }
  if (!missing.length) return;

  const now = Date.now();
  const due = missing.filter(slot => startMs + slot * intervalMs <= now);
  if (due.length) {
    const currentDueSlot = due[due.length - 1];
    const missedBefore = due.slice(0, -1);
    if (missedBefore.length) {
      missedBefore.forEach(slot => cameraSlots.add(slot));
      logCameraEvent("MISSED_SNAPSHOT", "slots=" + missedBefore.join(","));
    }
    snapshotTimer = setTimeout(async () => {
      const ok = await uploadCameraPhoto("SCHEDULED_SNAPSHOT", currentDueSlot);
      if (ok) scheduleNextCameraSnapshot(startMs, deadlineMs);
      else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
    }, 250);
    return;
  }

  const nextSlot = missing[0];
  const dueAt = startMs + nextSlot * intervalMs;
  snapshotTimer = setTimeout(async () => {
    const ok = await uploadCameraPhoto("SCHEDULED_SNAPSHOT", nextSlot);
    if (ok) scheduleNextCameraSnapshot(startMs, deadlineMs);
    else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
  }, Math.max(0, dueAt - now));
}

async function startCameraMonitoring(data, restored) {
  if (!cameraReady || !cameraStream || !faceDetector) {
    setCameraStatus("Camera is not ready. Contact the administrator.", "warning");
    return;
  }
  const startMs = new Date(data.startTime).getTime();
  const deadlineMs = new Date(data.deadline).getTime();
  if (!Number.isFinite(startMs) || !Number.isFinite(deadlineMs)) {
    setCameraStatus("Camera schedule could not be calculated.", "warning");
    return;
  }
  cameraSlots = new Set(Array.isArray(data.cameraSlots) ? data.cameraSlots.map(Number) : []);
  startFaceDetectionLoop();
  if (!cameraSlots.has(0)) {
    const initialSaved = await uploadCameraPhoto("INITIAL_SNAPSHOT", 0);
    if (!initialSaved && !isCompleted) {
      snapshotTimer = setTimeout(async () => {
        const retried = await uploadCameraPhoto("INITIAL_SNAPSHOT", 0);
        if (retried) scheduleNextCameraSnapshot(startMs, deadlineMs);
        else if (!isCompleted) snapshotTimer = setTimeout(() => scheduleNextCameraSnapshot(startMs, deadlineMs), 30000);
      }, 15000);
      return;
    }
  }
  scheduleNextCameraSnapshot(startMs, deadlineMs);
}

function stopCameraMonitoring(stopTracks) {
  if (faceDetectionTimer) clearInterval(faceDetectionTimer);
  faceDetectionTimer = null;
  if (snapshotTimer) clearTimeout(snapshotTimer);
  snapshotTimer = null;
  faceDetectionBusy = false;
  if (faceDetector && typeof faceDetector.close === "function") {
    try { faceDetector.close(); } catch (ignored) {}
  }
  faceDetector = null;
  cameraReady = false;
  if (stopTracks && cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
    cameraTrackHandlersAttached = false;
    if (cameraVideoNode) cameraVideoNode.srcObject = null;
  }
  if (cameraStatusNode && isCompleted) setCameraStatus("Assessment ended. Camera monitoring has stopped.", "success");
}

initializeCameraPanel();
loginForm.addEventListener("submit", handleLogin);
