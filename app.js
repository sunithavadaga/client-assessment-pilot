/****************************************************
 CLIENT ASSESSMENT PILOT — STEP 32: SEQUENTIAL 20 MCQs + SQL + DATA ANALYSIS
 20 intermediate MCQs | SQL task | Python task | 100 marks | 150-minute test
 The answer key is NOT present in this public file.
****************************************************/

"use strict";

const API_URL = "https://script.google.com/macros/s/AKfycbx4pxz0-zXvG5zOpqbEthW2uwxNICKx3y693RYya6OeZhWvnRb-Di9HTpd-1JhpO6CX/exec";
const STORAGE_KEY = "client_assessment_pilot_session";
const ALLOWED_RESPONSE_ORIGINS = origin =>
  origin === "https://script.google.com" ||
  /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com$/i.test(origin);


// Public exercise schema: the stock tables and seed rows supplied with this assessment.
const STOCK_MARKET_SCHEMA_SQL = "DROP TABLE IF EXISTS trades;\nDROP TABLE IF EXISTS holdings;\nDROP TABLE IF EXISTS portfolios;\nDROP TABLE IF EXISTS investors;\nDROP TABLE IF EXISTS stock_prices;\nDROP TABLE IF EXISTS companies;\n\n" + "-- Stock Market Schema\n-- companies, stocks, daily prices, portfolios, holdings, trades\n\nCREATE TABLE companies (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(500) NOT NULL,\n    ticker VARCHAR(500) UNIQUE NOT NULL,\n    sector VARCHAR(500),\n    exchange VARCHAR(500) DEFAULT 'NASDAQ',\n    market_cap_billions NUMERIC(10,2),\n    founded_year INTEGER\n);\n\nCREATE TABLE stock_prices (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    ticker VARCHAR(500),\n    price_date DATE NOT NULL,\n    open_price NUMERIC(10,2) NOT NULL,\n    close_price NUMERIC(10,2) NOT NULL,\n    high_price NUMERIC(10,2) NOT NULL,\n    low_price NUMERIC(10,2) NOT NULL,\n    volume BIGINT,\n    UNIQUE (ticker, price_date)\n);\n\nCREATE TABLE investors (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(500) NOT NULL,\n    email VARCHAR(500) UNIQUE NOT NULL,\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE portfolios (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    investor_id INTEGER,\n    name VARCHAR(500) NOT NULL,\n    cash_balance NUMERIC(12,2) DEFAULT 10000.00,\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE holdings (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    portfolio_id INTEGER,\n    ticker VARCHAR(500),\n    shares NUMERIC(12,4) NOT NULL,\n    avg_cost_basis NUMERIC(10,2) NOT NULL,\n    UNIQUE (portfolio_id, ticker)\n);\n\nCREATE TABLE trades (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    portfolio_id INTEGER,\n    ticker VARCHAR(500),\n    trade_type VARCHAR(500) CHECK (trade_type IN ('buy', 'sell')),\n    shares NUMERIC(12,4) NOT NULL,\n    price_per_share NUMERIC(10,2) NOT NULL,\n    total_amount NUMERIC(12,2) NOT NULL,\n    traded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nINSERT INTO companies (name, ticker, sector, exchange, market_cap_billions, founded_year) VALUES\n    ('Apple Inc.', 'AAPL', 'Technology', 'NASDAQ', 3150.00, 1976),\n    ('Microsoft Corp.', 'MSFT', 'Technology', 'NASDAQ', 2950.00, 1975),\n    ('NVIDIA Corp.', 'NVDA', 'Semiconductors', 'NASDAQ', 2200.00, 1993),\n    ('Alphabet Inc.', 'GOOGL', 'Technology', 'NASDAQ', 1980.00, 1998),\n    ('Amazon.com', 'AMZN', 'Consumer Discretionary', 'NASDAQ', 1820.00, 1994),\n    ('Meta Platforms', 'META', 'Communication', 'NASDAQ', 1350.00, 2004),\n    ('Tesla Inc.', 'TSLA', 'Automotive', 'NASDAQ', 680.00, 2003),\n    ('Berkshire Hathaway', 'BRK.B', 'Financials', 'NYSE', 860.00, 1839),\n    ('JPMorgan Chase', 'JPM', 'Financials', 'NYSE', 590.00, 1799),\n    ('Eli Lilly', 'LLY', 'Healthcare', 'NYSE', 780.00, 1876);\n\nINSERT INTO stock_prices (ticker, price_date, open_price, close_price, high_price, low_price, volume) VALUES\n    ('AAPL', DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), 227.50, 229.80, 230.10, 226.90, 52000000),\n    ('AAPL', DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), 229.80, 228.40, 231.50, 228.00, 48000000),\n    ('AAPL', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 228.40, 232.10, 232.80, 227.90, 61000000),\n    ('AAPL', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 232.10, 231.50, 233.20, 230.80, 44000000),\n    ('AAPL', CURRENT_DATE,     231.50, 233.80, 234.10, 231.00, 38000000),\n    ('MSFT', DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), 418.20, 421.50, 422.80, 417.60, 18000000),\n    ('MSFT', DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), 421.50, 419.80, 423.10, 419.20, 17500000),\n    ('MSFT', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 419.80, 425.60, 426.30, 419.40, 21000000),\n    ('MSFT', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 425.60, 423.90, 426.80, 423.10, 16000000),\n    ('MSFT', CURRENT_DATE,     423.90, 428.20, 429.50, 423.50, 19000000),\n    ('NVDA', DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), 138.40, 142.80, 143.50, 137.90, 220000000),\n    ('NVDA', DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), 142.80, 139.60, 143.20, 139.10, 198000000),\n    ('NVDA', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 139.60, 145.20, 145.80, 139.20, 245000000),\n    ('NVDA', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 145.20, 143.80, 145.90, 143.20, 189000000),\n    ('NVDA', CURRENT_DATE,     143.80, 147.50, 148.20, 143.50, 210000000),\n    ('GOOGL', DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), 193.10, 195.40, 195.90, 192.80, 22000000),\n    ('GOOGL', DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), 195.40, 194.20, 196.10, 193.80, 20000000),\n    ('GOOGL', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 194.20, 197.80, 198.20, 193.90, 25000000),\n    ('GOOGL', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 197.80, 196.50, 198.40, 196.10, 19000000),\n    ('GOOGL', CURRENT_DATE,     196.50, 199.20, 199.80, 196.20, 23000000),\n    ('TSLA', DATE_SUB(CURRENT_DATE, INTERVAL 4 DAY), 248.90, 254.20, 255.80, 248.10, 89000000),\n    ('TSLA', DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), 254.20, 249.80, 255.10, 249.20, 94000000),\n    ('TSLA', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 249.80, 258.40, 259.10, 249.50, 102000000),\n    ('TSLA', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 258.40, 256.90, 259.30, 256.20, 88000000),\n    ('TSLA', CURRENT_DATE,     256.90, 261.50, 262.10, 256.50, 95000000);\n\nINSERT INTO investors (name, email) VALUES\n    ('Alice Trader', 'alice@invest.com'),\n    ('Bob Warren', 'bob@invest.com'),\n    ('Carol Bull', 'carol@invest.com');\n\nINSERT INTO portfolios (investor_id, name, cash_balance) VALUES\n    (1, 'Alice Growth Portfolio', 5420.50),\n    (2, 'Bob Value Picks', 12890.00),\n    (3, 'Carol Tech Heavy', 2100.00);\n\nINSERT INTO holdings (portfolio_id, ticker, shares, avg_cost_basis) VALUES\n    (1, 'AAPL', 15, 210.50),\n    (1, 'NVDA', 20, 125.80),\n    (1, 'MSFT', 8, 400.20),\n    (2, 'AAPL', 50, 185.40),\n    (2, 'GOOGL', 30, 180.60),\n    (2, 'JPM', 25, 195.80),\n    (3, 'NVDA', 40, 110.20),\n    (3, 'MSFT', 12, 390.50),\n    (3, 'TSLA', 15, 220.40);\n\nINSERT INTO trades (portfolio_id, ticker, trade_type, shares, price_per_share, total_amount, traded_at) VALUES\n    (1, 'AAPL', 'buy', 15, 210.50, 3157.50, DATE_SUB(NOW(), INTERVAL 90 DAY)),\n    (1, 'NVDA', 'buy', 20, 125.80, 2516.00, DATE_SUB(NOW(), INTERVAL 60 DAY)),\n    (1, 'MSFT', 'buy', 8, 400.20, 3201.60, DATE_SUB(NOW(), INTERVAL 30 DAY)),\n    (2, 'AAPL', 'buy', 50, 185.40, 9270.00, DATE_SUB(NOW(), INTERVAL 120 DAY)),\n    (2, 'GOOGL', 'buy', 30, 180.60, 5418.00, DATE_SUB(NOW(), INTERVAL 90 DAY)),\n    (3, 'NVDA', 'buy', 40, 110.20, 4408.00, DATE_SUB(NOW(), INTERVAL 180 DAY)),\n    (3, 'TSLA', 'buy', 15, 220.40, 3306.00, DATE_SUB(NOW(), INTERVAL 60 DAY));";
const STOCK_MARKET_QUERY_MARKER = "-- STUDENT QUERY STARTS BELOW";

const CAMERA_INTERVAL_MINUTES = 5;
const MEDIAPIPE_VERSION = "1.5.0";
const FACE_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";
const MEDIAPIPE_BUNDLE_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/vision_bundle.mjs`;

const QUESTIONS = [
  {
    id: "Q1", text: "A sales analyst needs total revenue for the East region during January 2026. Region is in column B, OrderDate in column A and Revenue in column D. Which formula correctly applies all three conditions?",
    options: {
      A: '=SUMIF(B2:B500,"East",D2:D500)',
      B: '=SUMIFS(D2:D500,B2:B500,"East",A2:A500,">="&DATE(2026,1,1),A2:A500,"<"&DATE(2026,2,1))',
      C: '=COUNTIFS(B2:B500,"East",A2:A500,"January")',
      D: '=AVERAGEIFS(D2:D500,B2:B500,"East")'
    }
  },
  {
    id: "Q2", text: "An analyst uses a PivotTable to report the number of unique customers, but several customers have multiple transactions. Which PivotTable capability should be used?",
    options: {
      A: "Count the CustomerID field in a normal PivotTable",
      B: "Add CustomerID to the Rows area",
      C: "Use Distinct Count after adding the data to the Data Model",
      D: "Sort CustomerID and use Grand Total"
    }
  },
  {
    id: "Q3", text: "A worksheet is filtered to show only active transactions. The analyst wants a total that updates to include visible filtered rows and exclude manually hidden rows. Which function is most suitable?",
    options: {
      A: "SUM",
      B: "COUNT",
      C: "AVERAGE",
      D: "SUBTOTAL with function_num 109"
    }
  },
  {
    id: "Q4", text: "A lookup formula sometimes returns #N/A when a product code is missing. The report should display the text Not Found instead. Which formula is the best choice?",
    options: {
      A: '=IFERROR(XLOOKUP(G2,A2:A100,C2:C100),"Not Found")',
      B: '=SUM(G2,A2:A100)',
      C: '=COUNTIF(A2:A100,G2)',
      D: '=CONCAT(G2,C2:C100)'
    }
  },

  {
    id: "Q5", text: "A folder contains one Excel file for each month, and every file has the same column structure. The analyst wants one refreshable table containing all months. Which Power Query approach is most appropriate?",
    options: {
      A: "Import each file as a separate manual table and copy rows",
      B: "Get Data → From Folder, then Combine and Transform",
      C: "Use Conditional Formatting",
      D: "Create a relationship between the files"
    }
  },
  {
    id: "Q6", text: "A CSV import contains three report-title rows before the actual column headings. Which sequence should the analyst use to prepare the table correctly?",
    options: {
      A: "Remove Columns, then Group By",
      B: "Split Column, then Merge Queries",
      C: "Remove Top Rows (3), then Use First Row as Headers",
      D: "Replace Values, then Pivot Column"
    }
  },
  {
    id: "Q7", text: "A monthly report has separate columns for Jan, Feb, Mar and Apr. The analyst wants a tidy table with one Month column and one Sales column for easier analysis. Which transformation should be used?",
    options: {
      A: "Transpose only",
      B: "Group By",
      C: "Merge Columns",
      D: "Unpivot Columns"
    }
  },
  {
    id: "Q8", text: "A date column contains values such as 31/12/2025, but Power Query interprets them incorrectly because the computer uses a different regional format. What is the best fix?",
    options: {
      A: "Change Type → Using Locale and select the correct regional format",
      B: "Remove all date values",
      C: "Convert the date to a whole number",
      D: "Sort the column descending"
    }
  },

  {
    id: "Q9", text: "A report needs a Total Sales value that changes when users select a region or product category in slicers. Which DAX expression should be created as a measure?",
    options: {
      A: "Total Sales = COUNTROWS(Sales)",
      B: "Total Sales = SUM(Sales[NetAmount])",
      C: "Total Sales = MAX(Sales[NetAmount])",
      D: "Total Sales = DISTINCTCOUNT(Sales[NetAmount])"
    }
  },
  {
    id: "Q10", text: "A Total Sales measure already exists. The analyst needs a second measure that shows sales only for the Furniture category while retaining other report filters. Which DAX pattern is appropriate?",
    options: {
      A: "SUMX(Furniture, [Total Sales])",
      B: "FILTER([Total Sales], Product[Category])",
      C: 'CALCULATE([Total Sales], Product[Category] = "Furniture")',
      D: "RELATED([Total Sales])"
    }
  },
  {
    id: "Q11", text: "A Sales table contains many rows for each product, while the Product table contains one row per ProductID. Which relationship is normally appropriate in a star schema?",
    options: {
      A: "Many-to-many from Product to Sales",
      B: "One-to-one from Product to Sales",
      C: "Many-to-one from Product to Sales with bidirectional filtering always enabled",
      D: "One-to-many from Product[ProductID] to Sales[ProductID]"
    }
  },
  {
    id: "Q12", text: "A calculated total must respond dynamically to slicers and visual filters. Which statement best explains why a measure is preferred over a calculated column for this requirement?",
    options: {
      A: "A measure is evaluated in the current filter context when the visual is queried",
      B: "A measure stores a separate result permanently in every table row",
      C: "A calculated column always refreshes when a slicer changes",
      D: "Measures can only contain text values"
    }
  },

  {
    id: "Q13", text: "An analyst groups orders by CustomerID and wants only customers whose total order value is greater than 50,000. Which clause filters the aggregated groups?",
    options: {
      A: "WHERE SUM(OrderValue) > 50000",
      B: "HAVING SUM(OrderValue) > 50000",
      C: "ORDER BY SUM(OrderValue) > 50000",
      D: "DISTINCT SUM(OrderValue) > 50000"
    }
  },
  {
    id: "Q14", text: "A report must list every customer, including customers who have not placed any orders. After a LEFT JOIN from Customers to Orders, which expression correctly counts only actual orders?",
    options: {
      A: "COUNT(*)",
      B: "SUM(Customers.CustomerID)",
      C: "COUNT(Orders.OrderID)",
      D: "COUNT(DISTINCT Customers.CustomerID)"
    }
  },
  {
    id: "Q15", text: "An orders table has multiple orders per customer. The analyst needs to identify the most recent order for each customer using a window function. Which expression is appropriate?",
    options: {
      A: "ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate DESC)",
      B: "COUNT(*) OVER (ORDER BY CustomerID)",
      C: "SUM(OrderDate) GROUP BY CustomerID",
      D: "RANK(CustomerID)"
    }
  },
  {
    id: "Q16", text: "A query calculates total sales by region. Some regions have no matching sales rows after a LEFT JOIN, and the report should display 0 instead of NULL for the total. Which expression is suitable?",
    options: {
      A: "NULLIF(SUM(SalesAmount), 0)",
      B: "COALESCE(SUM(SalesAmount), 0)",
      C: "CONCAT(SUM(SalesAmount), 0)",
      D: "COUNT(SalesAmount, 0)"
    }
  },

  {
    id: "Q17", text: "A DataFrame df contains Region and Sales columns. The analyst wants total sales for each region. Which Pandas expression is correct?",
    options: {
      A: 'df["Region"].sum("Sales")',
      B: 'df.groupby("Sales")["Region"].count()',
      C: 'df.groupby("Region")["Sales"].sum()',
      D: 'df["Sales"].unique("Region")'
    }
  },
  {
    id: "Q18", text: "An analyst wants to keep only rows where Sales is greater than 1,000 and display only Region and Sales. Which Pandas statement is correct?",
    options: {
      A: 'df.loc[df["Sales"] > 1000, ["Region", "Sales"]]',
      B: 'df.groupby("Sales")["Region"]',
      C: 'df["Sales"].dropna(["Region"] > 1000)',
      D: 'df.loc[["Region", "Sales"] > 1000]'
    }
  },
  {
    id: "Q19", text: "The Age column contains missing values. The analyst wants to replace missing ages with the median age because the data contains some unusually high ages. Which expression is appropriate?",
    options: {
      A: 'df["Age"].dropna()',
      B: 'df["Age"].fillna(df["Age"].mean())',
      C: 'df["Age"].isna().sum()',
      D: 'df["Age"].fillna(df["Age"].median())'
    }
  },
  {
    id: "Q20", text: "A customer DataFrame and an orders DataFrame both contain CustomerID. The analyst needs all customers, including those with no orders, with order details where available. Which operation is correct?",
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
let answerVersion = 0;
let savedVersion = 0;
let savePumpPromise = null;
let isSubmitting = false;
let isCompleted = false;
let isFinalSyncWindow = false;
let automaticSubmitRetryCount = 0;
let saveStatusNode = null;
let mcqAnsweredCountNode = null;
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
let pythonLatestRunCode = "";
let pythonRunSavePromise = null;
let pythonEditorReady = false;
let pythonInitialCode = "";
let pythonAssessmentRendered = false;
let sqlEditorFrame = null;
let sqlEditorReady = false;
let sqlEditorCode = "";
let sqlEditorHasSource = false;
let sqlDraftTimer = null;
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
  if (sqlEditorFrame && event.source === sqlEditorFrame.contentWindow) {
    let expectedOrigin = "";
    try { expectedOrigin = new URL(sqlEditorFrame.src).origin; } catch (error) { return; }
    if (event.origin !== expectedOrigin) return;
    handleOneCompilerSqlMessage(event.data);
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

function clearSavedSession() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* Storage may be unavailable. */ }
}

/** Best-effort last-chance snapshot when a candidate closes or refreshes the tab. */
function sendEmergencyAutosaveBeacon() {
  if (!sessionState || isCompleted || typeof navigator.sendBeacon !== "function") return;
  const auth = { candidateId: sessionState.candidateId, sessionToken: sessionState.sessionToken };
  const send = (action, fields) => {
    try {
      const payload = JSON.stringify(Object.assign({ action: action }, auth, fields || {}));
      const body = new URLSearchParams({ payload: payload });
      // Keep within typical browser keepalive/beacon payload limits.
      if (body.toString().length > 58000) return false;
      return navigator.sendBeacon(API_URL, body);
    } catch (error) {
      return false;
    }
  };

  send("saveAnswers", { answers: Object.assign({}, answers) });

  const query = typeof currentSqlSource === "function" ? currentSqlSource() : sqlDraftQuery;
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  if (String(query || "").trim() || String(output || "").trim()) {
    send("saveSqlSubmission", { sqlQuery: String(query || ""), sqlOutput: String(output || "") });
  }

  if (String(pythonLatestCode || "").trim() && pythonLatestCode !== pythonLastSavedCode) {
    send("savePythonDraft", { pythonCode: String(pythonLatestCode) });
  }

  // Preserve the most recent Run output on abrupt tab close when it belongs
  // to the latest source. A newer un-run draft is saved separately above.
  const run = pythonLatestExecutionResult;
  const runCode = String(pythonLatestRunCode || "");
  if (run && runCode && runCode === String(pythonLatestCode || "")) {
    let exitCode = null;
    if (run.exitCode != null && Number.isFinite(Number(run.exitCode))) exitCode = Number(run.exitCode);
    else if (run.code != null && Number.isFinite(Number(run.code))) exitCode = Number(run.code);
    send("savePythonRun", {
      pythonCode: runCode,
      stdout: String(run.stdout || ""),
      stderr: String(run.stderr || run.error || ""),
      exitCode: exitCode
    });
  }
}

window.addEventListener("pagehide", sendEmergencyAutosaveBeacon);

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
  sqlEditorCode = sqlDraftQuery;
  sqlEditorHasSource = Boolean(sqlDraftQuery);
  sqlEditorReady = false;
  sqlLastSavedQuery = sqlDraftQuery;
  sqlLastSavedOutput = sqlDraftOutput;
  sqlAssessmentRendered = false;
  pythonInitialCode = data.pythonState && typeof data.pythonState.pythonCode === "string"
    ? data.pythonState.pythonCode : buildPythonStarterCode();
  pythonLatestCode = pythonInitialCode;
  pythonLastSavedCode = pythonInitialCode;
  pythonLatestExecutionResult = null;
  pythonLatestRunCode = "";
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

  renderMcqSection();
  if (cameraPanelNode && cameraPanelNode.parentElement !== assessmentSection) {
    assessmentSection.insertBefore(cameraPanelNode, assessmentArea);
  }
  if (cameraConsentInput) cameraConsentInput.closest("label").hidden = true;
  if (cameraEnableButton) cameraEnableButton.hidden = true;
  startCountdown(sessionState.localDeadline);
  updateSaveStatus("All answers saved", "success");
  startCameraMonitoring(data, restored).catch(error => setCameraStatus("Camera monitoring issue: " + error.message, "warning"));
}

function updateMcqAnsweredStatus() {
  if (!mcqAnsweredCountNode) return;
  const answered = QUESTIONS.filter(q => Boolean(answers[q.id])).length;
  mcqAnsweredCountNode.textContent = answered + " of " + QUESTIONS.length + " questions answered.";
}

function renderMcqSection() {
  if (!sessionState || isCompleted) return;
  pythonAssessmentRendered = false;
  sqlAssessmentRendered = false;
  assessmentArea.replaceChildren();

  const sectionHeader = document.createElement("div");
  sectionHeader.className = "mcq-section-header";
  const heading = document.createElement("h3");
  heading.className = "question-text mcq-section-title";
  heading.textContent = "Section 1 – Intermediate MCQ Assessment";
  const marks = document.createElement("p");
  marks.className = "mcq-section-marks";
  marks.textContent = "20 questions · Total: 40 marks";
  const instruction = document.createElement("p");
  instruction.className = "mcq-section-instruction";
  instruction.textContent = "Answer all questions in sequence. All 20 questions are displayed together below. Your selected answers are saved automatically.";
  mcqAnsweredCountNode = document.createElement("p");
  mcqAnsweredCountNode.className = "mcq-answered-count";
  mcqAnsweredCountNode.setAttribute("aria-live", "polite");
  sectionHeader.append(heading, marks, instruction, mcqAnsweredCountNode);
  assessmentArea.appendChild(sectionHeader);

  const questionList = document.createElement("div");
  questionList.className = "mcq-question-list";

  QUESTIONS.forEach((q, index) => {
    const card = document.createElement("section");
    card.className = "mcq-question-card";
    card.dataset.questionId = q.id;

    const meta = document.createElement("div");
    meta.className = "mcq-question-meta";
    const number = document.createElement("span");
    number.className = "mcq-question-number";
    number.textContent = "Question " + (index + 1);
    // Keep subject/topic labels hidden so candidates assess each question on its merits.
    meta.appendChild(number);

    const prompt = document.createElement("h4");
    prompt.className = "mcq-question-prompt";
    prompt.textContent = q.text;

    const optionsWrap = document.createElement("div");
    optionsWrap.className = "mcq-options mcq-options-list";
    Object.entries(q.options).forEach(([letter, labelText]) => {
      const label = document.createElement("label");
      label.className = "mcq-option";
      if (answers[q.id] === letter) label.classList.add("selected");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answer-" + q.id;
      radio.value = letter;
      radio.checked = answers[q.id] === letter;
      radio.disabled = isSubmitting;
      radio.addEventListener("change", () => {
        answers[q.id] = letter;
        answerVersion++;
        optionsWrap.querySelectorAll(".mcq-option").forEach(option => option.classList.remove("selected"));
        label.classList.add("selected");
        updateMcqAnsweredStatus();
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
      optionsWrap.appendChild(label);
    });

    card.append(meta, prompt, optionsWrap);
    questionList.appendChild(card);
  });
  assessmentArea.appendChild(questionList);

  const saveStatus = document.createElement("p");
  saveStatus.id = "answerSaveStatus";
  saveStatus.className = "save-status mcq-save-status";
  saveStatusNode = saveStatus;
  assessmentArea.appendChild(saveStatus);

  const actions = document.createElement("div");
  actions.className = "review-actions mcq-section-actions";
  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "submit-button";
  continueButton.textContent = "Continue to Section 2 – SQL";
  continueButton.disabled = isSubmitting;
  continueButton.addEventListener("click", async () => {
    try {
      continueButton.disabled = true;
      const saved = await flushAnswers();
      if (saved === false || isCompleted) return;
      const unanswered = QUESTIONS.filter(q => !answers[q.id]).length;
      if (unanswered > 0 && !window.confirm("You have " + unanswered + " unanswered question(s). Continue to Section 2 – SQL? You can return to Section 1 using the Back button in the SQL section.")) {
        continueButton.disabled = false;
        return;
      }
      renderSqlSection();
    } catch (error) {
      updateSaveStatus("Could not save your MCQ answers. Please retry. " + error.message, "error");
      continueButton.disabled = false;
    }
  });
  actions.appendChild(continueButton);
  assessmentArea.appendChild(actions);

  updateMcqAnsweredStatus();
  updateSaveStatus("Your answers are saved automatically when you select an option.", "success");
}

function setSqlStatus(message, kind = "normal") {
  if (!sqlStatusNode) return;
  sqlStatusNode.textContent = message;
  sqlStatusNode.style.color = kind === "error" ? "#b91c1c" : kind === "success" ? "#15803d" : "#64748b";
}

function extractStockQueryFromEditor(source) {
  const text = String(source == null ? "" : source);
  const upper = text.toUpperCase();
  const at = upper.lastIndexOf(STOCK_MARKET_QUERY_MARKER);
  return at >= 0 ? text.slice(at + STOCK_MARKET_QUERY_MARKER.length).trim() : text.trim();
}

function buildStockMarketEditorSource(savedSource) {
  const saved = String(savedSource == null ? "" : savedSource);
  if (saved.toUpperCase().includes(STOCK_MARKET_QUERY_MARKER)) return saved;
  const query = saved.trim();
  return STOCK_MARKET_SCHEMA_SQL + "\n\n" + STOCK_MARKET_QUERY_MARKER +
    "\n-- Write your SELECT query below. Do not change the setup script above.\n" + query;
}

function extractSqlCodeFromFiles(files) {
  if (!Array.isArray(files)) return null;
  const file = files.find(item => item && typeof item.content === "string" && /\.sql$/i.test(String(item.name || ""))) ||
    files.find(item => item && typeof item.content === "string");
  return file ? String(file.content) : null;
}

function populateStockMarketSqlEditor() {
  if (!sqlEditorFrame || !sqlEditorFrame.contentWindow || isCompleted) return;
  const source = buildStockMarketEditorSource(sqlDraftQuery);
  sqlEditorCode = source;
  sqlEditorHasSource = true;
  if (sqlQueryInput) sqlQueryInput.value = extractStockQueryFromEditor(source);
  sqlEditorFrame.contentWindow.postMessage({
    eventType: "populateCode",
    language: "mysql",
    files: [{ name: "main.sql", content: source }]
  }, "*");
  sqlEditorReady = true;
  scheduleSqlDraftSave();
  setSqlStatus("MySQL workspace loaded with the Stock Market schema. Your SQL draft autosaves while you work. Use Save SQL Answer to save your work; your latest query and output also autosave while you work.", "success");
}

function handleOneCompilerSqlMessage(data) {
  if (!data || typeof data !== "object" || isCompleted) return;
  const incomingCode = extractSqlCodeFromFiles(data.files);
  if (incomingCode !== null) {
    sqlEditorCode = incomingCode;
    sqlEditorHasSource = true;
    sqlDraftQuery = incomingCode;
    if (sqlQueryInput) sqlQueryInput.value = extractStockQueryFromEditor(incomingCode);
    scheduleSqlDraftSave();
  }

  // OneCompiler may include the result in its message. Keep the manual output box as a fallback.
  const result = data.result && typeof data.result === "object" ? data.result : null;
  const stdout = result && typeof result.stdout === "string" ? result.stdout : "";
  if (stdout.trim()) {
    sqlDraftOutput = stdout;
    if (sqlOutputInput) sqlOutputInput.value = stdout;
    scheduleSqlDraftSave();
    setSqlStatus("SQL execution output received. Saving query and output…", "success");
  }
}

function scheduleSqlDraftSave() {
  if (!sessionState || isCompleted) return;
  if (sqlDraftTimer) clearTimeout(sqlDraftTimer);
  setSqlStatus("SQL changed. Saving your latest query and output…");
  sqlDraftTimer = setTimeout(() => {
    sqlDraftTimer = null;
    saveSqlSubmissionNow()
      .then(() => setSqlStatus("Latest SQL query and output autosaved securely.", "success"))
      .catch(error => setSqlStatus("SQL autosave failed: " + error.message, "error"));
  }, 900);
}

function renderSqlSection() {
  if (!sessionState || isCompleted) return;
  sqlAssessmentRendered = true;
  pythonAssessmentRendered = false;
  pythonEditorFrame = null;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Section 2 – SQL Coding Task: Stock Investment Report";

  const marks = document.createElement("p");
  marks.className = "sql-marks";
  marks.textContent = "Total: 30 marks | Beginner level | One SQL query";

  const scenario = document.createElement("p");
  scenario.className = "sql-question-text";
  scenario.textContent = "A stock investment company wants to view the investments made by its customers. Using the Stock Market database, write one SQL query using the investors, portfolios, holdings, and companies tables to generate a Stock Investment Report showing the investor's name, portfolio name, stock ticker, company name, number of shares held, and average cost per share. Also calculate the total investment amount for each stock by multiplying the number of shares by the average cost per share and round the result to two decimal places. Display the report in ascending order of investor name and stock ticker.";

  const note = document.createElement("p");
  note.className = "sql-note";
  note.textContent = "The complete Stock Market schema and sample data are already loaded into the MySQL editor. Scroll to the top of the editor to inspect the setup, then write your SELECT query below the STUDENT QUERY marker. Each Run recreates the tables and reloads the sample data automatically.";

  const schemaReference = document.createElement("details");
  schemaReference.className = "sql-schema-reference";
  const schemaSummary = document.createElement("summary");
  schemaSummary.textContent = "View database schema – 6 tables";
  const schemaIntro = document.createElement("p");
  schemaIntro.className = "sql-note";
  schemaIntro.textContent = "The full CREATE TABLE statements and sample records are preloaded in the editor. Use this quick reference to identify the available tables and columns.";
  const schemaList = document.createElement("ul");
  schemaList.className = "sql-schema-list";
  const schemaTables = [
    ["companies", "id, name, ticker, sector, exchange, market_cap_billions, founded_year"],
    ["stock_prices", "id, ticker, price_date, open_price, close_price, high_price, low_price, volume"],
    ["investors", "id, name, email, created_at"],
    ["portfolios", "id, investor_id, name, cash_balance, created_at"],
    ["holdings", "id, portfolio_id, ticker, shares, avg_cost_basis"],
    ["trades", "id, portfolio_id, ticker, trade_type, shares, price_per_share, total_amount, traded_at"]
  ];
  schemaTables.forEach(([tableName, columnsText]) => {
    const item = document.createElement("li");
    const table = document.createElement("strong");
    table.textContent = tableName + " – ";
    const columnsTextNode = document.createElement("span");
    columnsTextNode.textContent = columnsText;
    item.append(table, columnsTextNode);
    schemaList.appendChild(item);
  });
  schemaReference.append(schemaSummary, schemaIntro, schemaList);

  const playground = document.createElement("a");
  playground.href = "https://onecompiler.com/mysql";
  playground.target = "_blank";
  playground.rel = "noopener noreferrer";
  playground.className = "sql-playground-link";
  playground.textContent = "Open MySQL editor in a separate tab (fallback)";

  const fallbackHelp = document.createElement("details");
  fallbackHelp.className = "sql-fallback-help";
  const fallbackSummary = document.createElement("summary");
  fallbackSummary.textContent = "Using the separate-tab fallback?";
  const fallbackText = document.createElement("p");
  fallbackText.className = "sql-note";
  fallbackText.textContent = "Download the Stock Market setup SQL, open it in a text editor, copy the full contents into the separate MySQL editor, then add your SELECT query at the end and run it. Paste your query and complete result into the boxes below; they autosave in this assessment.";
  const setupDownload = document.createElement("a");
  setupDownload.href = new URL("./stock_market_setup.sql", window.location.href).href;
  setupDownload.download = "stock_market_setup.sql";
  setupDownload.className = "sql-setup-download";
  setupDownload.textContent = "Download Stock Market setup SQL";
  fallbackHelp.append(fallbackSummary, fallbackText, setupDownload);

  const workspace = document.createElement("div");
  workspace.className = "sql-workspace";
  const editorLabel = document.createElement("h4");
  editorLabel.className = "sql-subheading";
  editorLabel.textContent = "OneCompiler MySQL workspace";
  sqlEditorFrame = document.createElement("iframe");
  sqlEditorFrame.id = "oneCompilerMySqlEditor";
  sqlEditorFrame.title = "MySQL coding workspace";
  sqlEditorFrame.src = "https://onecompiler.org/embed/mysql?codeChangeEvent=true&listenToEvents=true&hideLanguageSelection=true&hideNew=true&hideTitle=true";
  sqlEditorFrame.loading = "eager";
  sqlEditorFrame.setAttribute("allowfullscreen", "allowfullscreen");
  sqlEditorFrame.style.width = "100%";
  sqlEditorFrame.style.minHeight = "560px";
  sqlEditorFrame.style.border = "1px solid #cbd5e1";
  sqlEditorFrame.style.borderRadius = "12px";
  sqlEditorFrame.addEventListener("load", () => setTimeout(populateStockMarketSqlEditor, 1500));

  const status = document.createElement("p");
  status.className = "save-status";
  status.setAttribute("role", "status");
  sqlStatusNode = status;
  status.textContent = "Loading MySQL workspace…";
  workspace.append(editorLabel, sqlEditorFrame);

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
  sampleInstruction.textContent = "The table above shows only four sample records. Your query must return all nine holdings. The editor sends code changes to the portal for autosaving. If the Run result is not captured automatically, copy the complete result grid and paste it into the output box below; that box also autosaves.";

  const queryLabel = document.createElement("label");
  queryLabel.className = "sql-input-label";
  queryLabel.setAttribute("for", "stockSqlQuery");
  queryLabel.textContent = "SQL query captured from the editor (manual fallback)";
  sqlQueryInput = document.createElement("textarea");
  sqlQueryInput.id = "stockSqlQuery";
  sqlQueryInput.className = "sql-textarea";
  sqlQueryInput.rows = 5;
  sqlQueryInput.placeholder = "If the embedded editor is unavailable, paste your SELECT query here.";
  sqlQueryInput.value = extractStockQueryFromEditor(sqlDraftQuery);
  sqlQueryInput.addEventListener("input", () => {
    sqlEditorCode = sqlQueryInput.value;
    sqlEditorHasSource = false;
    sqlDraftQuery = sqlQueryInput.value;
    scheduleSqlDraftSave();
  });

  const outputLabel = document.createElement("label");
  outputLabel.className = "sql-input-label";
  outputLabel.setAttribute("for", "stockSqlOutput");
  outputLabel.textContent = "Execution output (autosaved; paste here if not captured from the editor)";
  sqlOutputInput = document.createElement("textarea");
  sqlOutputInput.id = "stockSqlOutput";
  sqlOutputInput.className = "sql-textarea sql-output-textarea";
  sqlOutputInput.rows = 10;
  sqlOutputInput.placeholder = "Paste the complete result table, including column headings and all 9 records.";
  sqlOutputInput.value = sqlDraftOutput;
  sqlOutputInput.addEventListener("input", () => {
    sqlDraftOutput = sqlOutputInput.value;
    scheduleSqlDraftSave();
  });

  const buttons = document.createElement("div");
  buttons.className = "review-actions sql-actions";
  const back = document.createElement("button");
  back.type = "button";
  back.className = "secondary-button";
  back.textContent = "Back to Section 1 – MCQs";
  back.disabled = isSubmitting;
  back.addEventListener("click", async () => {
    try {
      await flushSqlSubmission();
      renderMcqSection();
    } catch (error) {
      setSqlStatus("SQL work could not be saved. Please retry. " + error.message, "error");
    }
  });

  const save = document.createElement("button");
  save.type = "button";
  save.className = "sql-save-button";
  save.textContent = "Save SQL Answer";
  save.title = "Save the current SQL query and execution output to your candidate record.";
  save.disabled = isSubmitting;
  save.addEventListener("click", async () => {
    const queryBeforeSave = currentSqlSource();
    const outputBeforeSave = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
    if (!String(queryBeforeSave || "").trim() && !String(outputBeforeSave || "").trim()) {
      setSqlStatus("Nothing to save yet. Enter your SQL query and paste or generate its execution output first.", "error");
      return;
    }

    const originalLabel = save.textContent;
    try {
      save.disabled = true;
      save.textContent = "Saving SQL Answer…";
      const result = await flushSqlSubmission();
      if (result === true) {
        setSqlStatus("Your latest SQL query and output are already saved in your candidate record.", "success");
      } else {
        setSqlStatus(result && result.message
          ? result.message
          : "SQL query and output saved securely. Your latest saved work will be evaluated at submission.", "success");
      }
    } catch (error) {
      setSqlStatus("SQL save failed: " + error.message, "error");
    } finally {
      save.textContent = originalLabel;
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
      setSqlStatus("SQL work could not be saved. Please retry. " + error.message, "error");
    } finally {
      next.disabled = isSubmitting;
    }
  });
  buttons.append(back, save, next);

  assessmentArea.append(heading, marks, scenario, note, schemaReference, playground, fallbackHelp, workspace,
    columnsTitle, columns, sampleTitle, sampleWrap, sampleInstruction,
    queryLabel, sqlQueryInput, outputLabel, sqlOutputInput, buttons, status);
}

function currentSqlSource() {
  return sqlEditorHasSource ? sqlEditorCode : (sqlQueryInput ? sqlQueryInput.value : sqlDraftQuery);
}

async function saveSqlSubmissionNow() {
  if (!sessionState || isCompleted) return { ok: false, message: "Assessment session is not active." };
  if (sqlSavePromise) {
    const pending = sqlSavePromise;
    await pending;
    if (sqlSavePromise === pending) sqlSavePromise = null;
  }

  const query = currentSqlSource();
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  sqlDraftQuery = query;
  sqlDraftOutput = output;
  if (query === sqlLastSavedQuery && output === sqlLastSavedOutput) {
    return { ok: true, message: "Latest SQL work is already saved." };
  }

  const operation = callBackend({
    action: "saveSqlSubmission",
    candidateId: sessionState.candidateId,
    sessionToken: sessionState.sessionToken,
    sqlQuery: query,
    sqlOutput: output
  }).then(result => {
    if (!result.ok) {
      if (result.completed || result.code === "TIME_EXPIRED" || result.code === "ALREADY_SUBMITTED") showCompleted(result);
      throw new Error(result.message || "SQL work could not be saved.");
    }
    sqlLastSavedQuery = query;
    sqlLastSavedOutput = output;
    return result;
  });
  sqlSavePromise = operation;
  try {
    return await operation;
  } finally {
    if (sqlSavePromise === operation) sqlSavePromise = null;
  }
}

async function flushSqlSubmission() {
  if (sqlDraftTimer) {
    clearTimeout(sqlDraftTimer);
    sqlDraftTimer = null;
  }
  if (sqlSavePromise) await sqlSavePromise;
  const query = currentSqlSource();
  const output = sqlOutputInput ? sqlOutputInput.value : sqlDraftOutput;
  sqlDraftQuery = query;
  sqlDraftOutput = output;
  if (query === sqlLastSavedQuery && output === sqlLastSavedOutput) return true;
  if (!query.trim() && !output.trim() && sqlLastSavedQuery === null) return true;
  return await saveSqlSubmissionNow();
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
  }, 900);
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
    pythonLatestRunCode = String(executedCode || "");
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
  sqlEditorFrame = null;
  sqlEditorReady = false;
  pythonAssessmentRendered = true;
  assessmentArea.replaceChildren();

  const heading = document.createElement("h3");
  heading.className = "question-text";
  heading.textContent = "Section 3 – Data Analysis (Python / Pandas)";
  const intro = document.createElement("p");
  intro.textContent = "Total: 30 marks (15 marks for a completely correct Total_Sales column and 15 marks for a completely correct Running_Total column). Calculate both values for every record, preserve the original dataset order (ascending ID), and submit one row per input record.";
  const instructions = document.createElement("ol");
  [
    "Write your solution in solution.py. The portal automatically saves your source code as you work.",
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
  if (sqlDraftTimer) { clearTimeout(sqlDraftTimer); sqlDraftTimer = null; }
  if (!automatic && !window.confirm("Submit your assessment now? You will not be able to change your answers after submission.")) return;

  if (!automatic) automaticSubmitRetryCount = 0;
  isSubmitting = true;
  isFinalSyncWindow = Boolean(automatic || Date.now() >= sessionState.localDeadline);
  const submittingText = isFinalSyncWindow
    ? "Time is up. Saving your latest work and submitting…"
    : "Saving and submitting your answers…";
  stopCameraMonitoring(true);
  if (pythonAssessmentRendered) setPythonStatus(submittingText);
  else if (sqlAssessmentRendered) setSqlStatus(submittingText);
  else updateSaveStatus(submittingText);

  // Freeze every student-editable control at manual submit or timer expiry.
  // The backend's short grace window is only for saves already in flight.
  assessmentArea.querySelectorAll("input, textarea, button, select").forEach(control => {
    control.disabled = true;
  });
  if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "none";
  if (sqlEditorFrame) sqlEditorFrame.style.pointerEvents = "none";
  try {
    // Persist all three sections before the server locks the attempt. The server
    // accepts these in-flight requests for a 20-second final-sync grace period.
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
      auto: Boolean(isFinalSyncWindow)
    });

    if (!result.ok) throw new Error(result.message || "Submission could not be completed.");
    automaticSubmitRetryCount = 0;
    showCompleted(result);
  } catch (error) {
    const now = Date.now();
    const deadlineReached = now >= sessionState.localDeadline;
    const graceStillOpen = now < sessionState.localDeadline + 18000;
    if ((automatic || deadlineReached) && graceStillOpen && automaticSubmitRetryCount < 7) {
      automaticSubmitRetryCount++;
      const retryMessage = "Connection interrupted while finalising. Saving your latest work and retrying…";
      if (pythonAssessmentRendered) setPythonStatus(retryMessage);
      else if (sqlAssessmentRendered) setSqlStatus(retryMessage);
      else updateSaveStatus(retryMessage);
      isSubmitting = false;
      setTimeout(() => {
        if (!isCompleted && sessionState) submitAssessment(true);
      }, 2000);
      return;
    }
    if (automatic || deadlineReached) {
      const finalizingMessage = "Your time has ended. The server is finalising your saved work…";
      if (pythonAssessmentRendered) setPythonStatus(finalizingMessage);
      else if (sqlAssessmentRendered) setSqlStatus(finalizingMessage);
      else updateSaveStatus(finalizingMessage);
      setTimeout(() => verifyAutomaticFinalization(0), 2000);
      return;
    }
    const message = "Submission issue: " + error.message + ". Your last successfully autosaved work remains on the server.";
    if (pythonAssessmentRendered) {
      setPythonStatus(message, "error");
      if (pythonEditorFrame && Date.now() < sessionState.localDeadline) pythonEditorFrame.style.pointerEvents = "auto";
    } else if (sqlAssessmentRendered) {
      setSqlStatus(message, "error");
      if (sqlEditorFrame && Date.now() < sessionState.localDeadline) sqlEditorFrame.style.pointerEvents = "auto";
    } else {
      updateSaveStatus(message, "error");
    }
  } finally {
    if (!isCompleted && Date.now() < sessionState.localDeadline) {
      isSubmitting = false;
      isFinalSyncWindow = false;
      assessmentArea.querySelectorAll("input, textarea, button, select").forEach(control => {
        control.disabled = false;
      });
      if (pythonEditorFrame) pythonEditorFrame.style.pointerEvents = "auto";
      if (sqlEditorFrame) sqlEditorFrame.style.pointerEvents = "auto";
    }
  }
}

async function verifyAutomaticFinalization(attempt = 0) {
  if (!sessionState || isCompleted) return;
  try {
    const result = await callBackend({
      action: "resume",
      candidateId: sessionState.candidateId,
      sessionToken: sessionState.sessionToken
    });
    if (result && (result.completed || result.code === "ALREADY_SUBMITTED")) {
      showCompleted();
      return;
    }
  } catch (error) {
    // The one-minute server expiry trigger remains the final backstop.
  }
  if (attempt < 12 && !isCompleted) {
    setTimeout(() => verifyAutomaticFinalization(attempt + 1), 1500);
  }
}

function showCompleted() {
  // The server remains authoritative for the one-attempt rule. Clear only this
  // browser's completed-session token so the next candidate can log in without
  // refreshing or being redirected into the previous candidate's completion screen.
  clearSavedSession();
  if (timerInterval) clearInterval(timerInterval);
  if (pythonDraftTimer) clearTimeout(pythonDraftTimer);
  if (sqlDraftTimer) clearTimeout(sqlDraftTimer);
  pythonDraftTimer = null;
  sqlDraftTimer = null;
  isCompleted = true;
  isSubmitting = false;
  isFinalSyncWindow = false;
  automaticSubmitRetryCount = 0;
  pythonEditorFrame = null;
  sqlEditorFrame = null;
  stopCameraMonitoring(true);

  loginSection.hidden = true;
  assessmentSection.hidden = false;
  welcomeMessage.hidden = true;
  sessionMessage.hidden = true;
  timerDisplay.hidden = true;
  if (cameraPanelNode) cameraPanelNode.hidden = true;
  assessmentArea.replaceChildren();

  const card = document.createElement("section");
  card.className = "completion-card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");

  const icon = document.createElement("div");
  icon.className = "completion-check-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "✓";

  const title = document.createElement("h3");
  title.textContent = "Thank you!";

  const message = document.createElement("p");
  message.textContent = "Your assessment has been submitted successfully.";

  card.append(icon, title, message);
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
      if (result.code === "SESSION_NOT_ACTIVE" || result.code === "ALREADY_SUBMITTED") {
        clearSavedSession();
        sessionState = null;
        isCompleted = false;
        assessmentSection.hidden = true;
        loginSection.hidden = false;
        loginButton.disabled = false;
        showStatus(
          "The previous browser session is no longer active. You may log in with an eligible candidate's details.",
          "normal"
        );
        return;
      }
      showStatus(result.message || "Unable to resume this session. Contact the administrator.", "error");
      return;
    }
    if (result.completed) {
      // This is a completed token left in this browser from an earlier candidate.
      // Do not show the old candidate's thank-you page over the login form.
      // The backend still prevents that candidate from starting a second attempt.
      clearSavedSession();
      sessionState = null;
      isCompleted = false;
      assessmentSection.hidden = true;
      loginSection.hidden = false;
      loginButton.disabled = false;
      showStatus(
        "The previous attempt on this browser has already been submitted. You may now log in with the next candidate's details.",
        "normal"
      );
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
    "This pilot uses your webcam during the assessment. One photo is saved when the test starts and then every 5 minutes. Face presence and face count are checked on this device. Photos are stored for assessment-team review. The face-detection library may send technical usage/performance metrics to its provider, but the video frames used for face detection are processed on this device. Camera alerts do not automatically stop your test. This pilot does not identify a person's identity.");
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
