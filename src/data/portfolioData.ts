export type ScoreFactor = {
  id: string;
  label: string;
  shortMetric: string;
  proofNote: string;
  band: string;
  impactWeight: number;
};

export type KpiMetric = {
  id: string;
  displayValue: string;
  countTarget?: number;
  countSuffix?: string;
  label: string;
  sublabel: string;
  tag: string;
};

export type SkillCategoryId =
  | "all"
  | "sql-big-data"
  | "bi-automation"
  | "python-databases"
  | "data-quality"
  | "domain-expertise";

export type SkillItem = {
  name: string;
  category: Exclude<SkillCategoryId, "all">;
  groupLabel: string;
  utilization: number;
  appliedAt: string;
  contextNote: string;
};

export type TradeLineVerticalId = "mfi" | "insurance";

export type VerticalChartPoint = {
  period: string;
  primary: number;
  secondary: number;
  primaryLabel: string;
  secondaryLabel: string;
};

export type TradeLineVertical = {
  id: TradeLineVerticalId;
  tabLabel: string;
  cadenceBadge: string;
  title: string;
  bullets: string[];
  chartTitle: string;
  chartSubtitle: string;
  primarySeriesName: string;
  secondarySeriesName: string;
  primaryUnit: string;
  secondaryUnit: string;
  chartData: VerticalChartPoint[];
};

export type TruCortexModule = {
  id: "impact-radar" | "roleshield" | "schemalens";
  label: string;
  badge: string;
  headline: string;
  metricPill: string;
  summary: string;
  rows: {
    key: string;
    value: string;
    status: "alert" | "secure" | "verified";
  }[];
};

export type CertificationItem = {
  id: string;
  issuer: string;
  title: string;
  year: string;
  description: string;
  credentialCode: string;
};

export type AwardItem = {
  id: string;
  rank: string;
  title: string;
  venue: string;
  year: string;
  description: string;
};

export const portfolioData = {
  reportMeta: {
    controlNo: "CIR-SM-2026",
    profileStatus: "ACTIVE & VERIFIED",
    lastUpdated: "2026",
    monogram: "SM",
    monogramCode: "SM // CIR",
    headerTitle: "CANDIDATE INFORMATION REPORT",
    resumePath: "/Sujith_Mudakala_Resume.pdf",
    resumeFileName: "Sujith_Mudakala_Resume.pdf",
  },

  navLinks: [
    { label: "Score Summary", href: "#score-summary" },
    { label: "Skills Mix", href: "#skills-mix" },
    { label: "Trade Line (Experience)", href: "#trade-line" },
    { label: "Projects", href: "#projects" },
    { label: "Credentials", href: "#credentials" },
    { label: "Soft Enquiry", href: "#soft-enquiry" },
  ],

  hero: {
    statusRibbon: "ACTIVE PROFILE",
    location: "MUMBAI, INDIA",
    controlId: "CONTROL ID: CIR-SM-2026",
    name: "Sujith Mudakala",
    subtitle:
      "Data Analyst (Big Data) | SQL & Spark SQL | Python Excel Automation | Credit & Insurance Analytics",
    summary:
      "Data Analyst Apprentice (Big Data) at TransUnion CIBIL in the Solutions & Product team, analyzing 20M+ credit bureau loan records using Spark SQL on Hadoop across monthly Microfinance (MFI) and weekly Consumer Insurance analytics. Specializes in automated Python-driven Excel dashboards, MIS reporting, and member-level data quality audits.",
  },

  scoreProfile: {
    score: 885,
    minScore: 300,
    maxScore: 900,
    badge: "EXCEPTIONAL ANALYTICS PROFILE",
    bureauPercentile: "TOP-TIER DATAOPS & CREDIT ANALYTICS",
    factors: [
      {
        id: "big-data-scale",
        label: "Big Data Scale",
        shortMetric: "20M+ records",
        proofNote:
          "20M+ monthly loan records queried via Spark SQL on Hadoop for MFI portfolio, origination, and enquiry billing.",
        band: "HIGH VOLUME",
        impactWeight: 96,
      },
      {
        id: "automation-velocity",
        label: "Automation Velocity",
        shortMetric: "2–4 hrs → Mins",
        proofNote:
          "2–4 hrs → Mins reporting turnaround via Python (openpyxl, pywin32/COM) interactive Excel dashboards.",
        band: "90%+ TIME SAVED",
        impactWeight: 95,
      },
      {
        id: "dual-vertical-depth",
        label: "Dual-Vertical Depth",
        shortMetric: "MFI + Insurance",
        proofNote:
          "Monthly MFI (Portfolio/Origination/Billing) + Weekly Consumer Insurance MIS delivered for internal & insurer stakeholders.",
        band: "DUAL CADENCE",
        impactWeight: 92,
      },
      {
        id: "data-quality-rating",
        label: "Data Quality Rating",
        shortMetric: "Member Audits",
        proofNote:
          "Member-level audits, row-count reconciliation & automated snapshot validation ensuring zero broken metrics before release.",
        band: "ZERO-DEFECT SLA",
        impactWeight: 94,
      },
    ] satisfies ScoreFactor[],
  },

  kpiMetrics: [
    {
      id: "records-analyzed",
      displayValue: "20M+",
      countTarget: 20,
      countSuffix: "M+",
      label: "Credit Bureau Records Analyzed",
      sublabel: "Spark SQL on Hadoop Cluster",
      tag: "SCALE",
    },
    {
      id: "automation-gain",
      displayValue: "2–4 hrs → Mins",
      label: "Reporting Automation Gain",
      sublabel: "Python openpyxl & pywin32 COM",
      tag: "VELOCITY",
    },
    {
      id: "core-verticals",
      displayValue: "2 Core Verticals",
      countTarget: 2,
      countSuffix: " Core Verticals",
      label: "MFI (Monthly) & Insurance (Weekly)",
      sublabel: "Solutions & Product Team",
      tag: "COVERAGE",
    },
    {
      id: "unified-domains",
      displayValue: "6 Domains",
      countTarget: 6,
      countSuffix: " Domains",
      label: "Unified in TruCortex Architecture",
      sublabel: "Enterprise AI Governance Concept",
      tag: "GOVERNANCE",
    },
  ] satisfies KpiMetric[],

  skillCategories: [
    { id: "all" as const, label: "All Skills" },
    { id: "sql-big-data" as const, label: "SQL & Big Data" },
    { id: "bi-automation" as const, label: "BI & Automation" },
    { id: "python-databases" as const, label: "Python & Databases" },
    { id: "data-quality" as const, label: "Data Quality" },
    { id: "domain-expertise" as const, label: "Domain Expertise" },
  ],

  skills: [
    // SQL & Data Analysis
    {
      name: "SQL (CTEs, Window Functions)",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 95,
      appliedAt: "TransUnion CIBIL · TruZero",
      contextNote: "Multi-step analytical queries, cohort rollups & deduping",
    },
    {
      name: "Spark SQL",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 94,
      appliedAt: "TransUnion CIBIL · Hadoop",
      contextNote: "Querying 20M+ monthly bureau loan records on cluster",
    },
    {
      name: "HiveQL",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 89,
      appliedAt: "TransUnion CIBIL · TruZero",
      contextNote: "Partitioned bureau table exploration & schema auditing",
    },
    {
      name: "Exploratory Data Analysis (EDA)",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 92,
      appliedAt: "MFI & Insurance MIS",
      contextNote: "Anomaly detection across borrower & enquiry snapshots",
    },
    {
      name: "Trend Analysis",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 91,
      appliedAt: "Weekly Insurance & Monthly MFI",
      contextNote: "Tracking borrower behavior, origination & market shifts",
    },
    {
      name: "Enquiry Analysis",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 93,
      appliedAt: "Consumer Insurance & MFI Billing",
      contextNote: "Volume tracking, insurer share & billing reconciliation",
    },
    {
      name: "Statistical Analysis",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 85,
      appliedAt: "Deloitte · TransUnion CIBIL",
      contextNote: "Variance checks, distribution shifts & outlier thresholds",
    },
    {
      name: "Root Cause Analysis",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 90,
      appliedAt: "Member Audits · Six Sigma",
      contextNote: "Isolating missing/mismatched records before MIS release",
    },
    {
      name: "KPI Reporting",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 95,
      appliedAt: "Solutions & Product Team",
      contextNote: "Automated stakeholder KPI scorecards & SLA summaries",
    },
    {
      name: "MIS Reporting",
      category: "sql-big-data",
      groupLabel: "SQL & Data Analysis",
      utilization: 96,
      appliedAt: "Monthly MFI & Weekly Insurance",
      contextNote: "End-to-end production MIS pipelines in minutes",
    },
    // Big Data & Tools (grouped under SQL & Big Data filter with distinct groupLabel)
    {
      name: "Apache Spark (PySpark)",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 88,
      appliedAt: "Hadoop Cluster · Big Data",
      contextNote: "Distributed aggregation across large bureau partitions",
    },
    {
      name: "Hadoop (HDFS)",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 87,
      appliedAt: "TransUnion CIBIL Cluster",
      contextNote: "Reading & validating distributed snapshot storage",
    },
    {
      name: "Hive",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 88,
      appliedAt: "TransUnion CIBIL · TruZero",
      contextNote: "Metastore catalog browsing & table-level profiling",
    },
    {
      name: "Parquet",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 90,
      appliedAt: "TruZero DataOps Workspace",
      contextNote: "Columnar storage for high-speed local DuckDB checks",
    },
    {
      name: "Amazon Web Services (AWS)",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 80,
      appliedAt: "AWS Certified Training",
      contextNote: "Cloud practitioner essentials, DevOps & testing workflows",
    },
    {
      name: "Git",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 88,
      appliedAt: "TruZero · Engineering",
      contextNote: "Version control for SQL scripts & automation modules",
    },
    {
      name: "GitHub",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 87,
      appliedAt: "Portfolio & Analytics Tooling",
      contextNote: "Repository management & collaborative workflows",
    },
    {
      name: "Linux",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 84,
      appliedAt: "Hadoop & SSH/SFTP Console",
      contextNote: "CLI file transfers, log inspection & cluster workflows",
    },
    {
      name: "REST APIs",
      category: "sql-big-data",
      groupLabel: "Big Data & Tools",
      utilization: 82,
      appliedAt: "TruCortex · TruZero LLM",
      contextNote: "Service integrations & local LLM workspace calls",
    },

    // BI & Data Visualization
    {
      name: "Microsoft Excel (Interactive Dashboards, Pivot Tables, Slicers, XLOOKUP, Power Query)",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 97,
      appliedAt: "TransUnion CIBIL · Insurer MIS",
      contextNote: "Zero-sharing-barrier executive workbooks built programmatically",
    },
    {
      name: "Power BI",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 86,
      appliedAt: "Deloitte · Analytics Modeling",
      contextNote: "Power BI-style UX replicated directly inside automated Excel",
    },
    {
      name: "Tableau (Data Extraction & Reporting)",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 84,
      appliedAt: "TransUnion CIBIL · MFI Team",
      contextNote: "Ad-hoc data extraction & cross-verification reporting",
    },
    {
      name: "Executive & Insurer Dashboards",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 95,
      appliedAt: "Top Insurers & Product Leads",
      contextNote: "Client-ready weekly & monthly insight decks",
    },
    {
      name: "Reporting Automation",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 96,
      appliedAt: "MFI & Consumer Insurance",
      contextNote: "Cutting 2–4 hour manual reporting cycles down to minutes",
    },
    {
      name: "Plotly",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 88,
      appliedAt: "TruZero DataOps Workspace",
      contextNote: "Interactive exploratory visual charts inside desktop app",
    },
    {
      name: "Matplotlib",
      category: "bi-automation",
      groupLabel: "BI & Data Visualization",
      utilization: 83,
      appliedAt: "Python EDA & Audits",
      contextNote: "Distribution checks & quick diagnostic snapshots",
    },

    // Programming & Databases
    {
      name: "Python",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 94,
      appliedAt: "Automation · TruZero",
      contextNote: "End-to-end ETL, validation pipelines & Excel automation",
    },
    {
      name: "pandas",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 93,
      appliedAt: "MIS Aggregation & Audits",
      contextNote: "Dataframe reshaping, joins & discrepancy checks",
    },
    {
      name: "NumPy",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 86,
      appliedAt: "Quantitative Profiling",
      contextNote: "Vectorized metric computations & threshold checks",
    },
    {
      name: "openpyxl",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 95,
      appliedAt: "Automated Excel Engine",
      contextNote: "Styled multi-sheet executive tables, formatting & KPI cards",
    },
    {
      name: "pywin32 (COM Automation)",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 92,
      appliedAt: "Interactive Slicers & Pivots",
      contextNote: "Programmatic Excel PivotCaches, slicers & chart refresh",
    },
    {
      name: "DuckDB",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 90,
      appliedAt: "TruZero Validation Engine",
      contextNote: "Sub-second local analytical validation over Parquet & CSV",
    },
    {
      name: "SQLite",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 88,
      appliedAt: "TruZero Audit Store",
      contextNote: "Persistent logging of every CSV & schema validation run",
    },
    {
      name: "SQLGlot",
      category: "python-databases",
      groupLabel: "Programming & Databases",
      utilization: 85,
      appliedAt: "TruZero · TruCortex",
      contextNote: "SQL AST parsing, dialect checks & join verification",
    },

    // Data Quality & Governance
    {
      name: "Data Cleaning",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 95,
      appliedAt: "Monthly & Weekly Snapshots",
      contextNote: "Handling nulls, formatting drift & duplicate bureau rows",
    },
    {
      name: "Data Validation",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 96,
      appliedAt: "TransUnion CIBIL · TruZero",
      contextNote: "Automated pre-release sanity & business rule gates",
    },
    {
      name: "Data Reconciliation",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 92,
      appliedAt: "MFI Billing & Insurer MIS",
      contextNote: "Cross-checking totals between raw cluster tables & dashboards",
    },
    {
      name: "Member-Level Data Quality Audits",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 94,
      appliedAt: "TransUnion CIBIL",
      contextNote: "Spotting lender/insurer submission gaps before reporting",
    },
    {
      name: "Snapshot Auditing",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 93,
      appliedAt: "Monthly MFI Bureau Cutoffs",
      contextNote: "Row-count checks and period-over-period delta verification",
    },
    {
      name: "Schema Validation",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 90,
      appliedAt: "TruZero CSV Validator",
      contextNote: "Automated column-type and field-mapping checks via DuckDB",
    },
    {
      name: "PII Masking",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 89,
      appliedAt: "TruCortex Architecture",
      contextNote: "Zero-PII data-dictionary mapper & GuardLLM design",
    },
    {
      name: "RBAC",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 88,
      appliedAt: "TruCortex · RoleShield",
      contextNote: "Role-gated slide visibility & approved document routing",
    },
    {
      name: "Lean Six Sigma (White Belt)",
      category: "data-quality",
      groupLabel: "Data Quality & Governance",
      utilization: 86,
      appliedAt: "TransUnion Certification (2026)",
      contextNote: "Process waste elimination & structured defect prevention",
    },

    // Domain Expertise
    {
      name: "Credit Analytics",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 95,
      appliedAt: "TransUnion CIBIL",
      contextNote: "Loan origination, borrower shifts & enquiry behavior",
    },
    {
      name: "Credit Bureau Data",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 94,
      appliedAt: "20M+ Monthly Loan Records",
      contextNote: "Trade-line snapshots, member submissions & enquiry logs",
    },
    {
      name: "Microfinance (MFI)",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 93,
      appliedAt: "Solutions & Product Team",
      contextNote: "Monthly portfolio, loan origination & segment performance",
    },
    {
      name: "MFI Portfolio & Loan Origination",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 92,
      appliedAt: "Monthly Bureau Snapshots",
      contextNote: "Tracking active portfolio health & disbursal trends",
    },
    {
      name: "Enquiry Billing",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 90,
      appliedAt: "MFI Operations & Analytics",
      contextNote: "Spark SQL reconciliation of billable credit enquiry volumes",
    },
    {
      name: "Consumer Insurance",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 93,
      appliedAt: "Weekly Insurance MIS",
      contextNote: "Segment shifts, insurer benchmarking & product discussions",
    },
    {
      name: "Insurance Enquiry MIS",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 94,
      appliedAt: "Top Insurers & Internal Leads",
      contextNote: "Weekly automated enquiry dashboards & accuracy validation",
    },
    {
      name: "Financial Data",
      category: "domain-expertise",
      groupLabel: "Domain Expertise",
      utilization: 91,
      appliedAt: "Credit & Insurance Verticals",
      contextNote: "High-precision tabular reconciliation & KPI governance",
    },
  ] satisfies SkillItem[],

  tradeLineExperience: {
    accountCode: "TL-TU-CIBIL-01",
    organization: "TransUnion CIBIL",
    team: "Solutions & Product Team (MFI & Consumer Insurance)",
    role: "Data Analyst Apprentice (Big Data)",
    location: "Mumbai, India",
    tenure: "Jan 2026 – Present",
    status: "ACTIVE ACCOUNT",
    deliveryTimelineLabel: "On-Time MIS & Snapshot Delivery",
    deliveryMonths: [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "PRESENT",
    ],
    verticals: [
      {
        id: "mfi",
        tabLabel: "Microfinance (MFI) Analytics",
        cadenceBadge: "Monthly Credit Bureau Data",
        title: "Microfinance (MFI) Analytics — Monthly Credit Bureau Data",
        bullets: [
          "Query and analyze 20M+ monthly credit bureau loan records using Spark SQL on a Hadoop cluster to support MFI portfolio tracking, loan origination, and enquiry billing analysis.",
          "Review monthly MFI data snapshots to spot changes in borrower behavior, loan volumes, enquiry patterns, and product performance for the Solutions & Product team.",
          "Built automated, Power BI-style interactive Excel KPI/MIS dashboards using Python (openpyxl, pywin32/COM automation) to remove sharing barriers—cutting monthly reporting from 2–4 hours down to a few minutes—and use Tableau for ad-hoc data extraction.",
          "Run monthly data cleaning, row-count checks, and member-level data quality audits to catch and fix reporting errors before numbers reach stakeholders.",
        ],
        chartTitle: "Monthly MFI Bureau Snapshot & Enquiry Index",
        chartSubtitle: "Sample 2026 monthly cycle (20M+ loan records scale)",
        primarySeriesName: "Loan Records (M)",
        secondarySeriesName: "Enquiry Volume Index",
        primaryUnit: "M",
        secondaryUnit: " idx",
        chartData: [
          { period: "Jan", primary: 20.1, secondary: 100, primaryLabel: "20.1M", secondaryLabel: "100 idx" },
          { period: "Feb", primary: 20.4, secondary: 103, primaryLabel: "20.4M", secondaryLabel: "103 idx" },
          { period: "Mar", primary: 21.0, secondary: 109, primaryLabel: "21.0M", secondaryLabel: "109 idx" },
          { period: "Apr", primary: 20.8, secondary: 106, primaryLabel: "20.8M", secondaryLabel: "106 idx" },
          { period: "May", primary: 21.3, secondary: 112, primaryLabel: "21.3M", secondaryLabel: "112 idx" },
          { period: "Jun", primary: 21.9, secondary: 115, primaryLabel: "21.9M", secondaryLabel: "115 idx" },
          { period: "Jul", primary: 22.2, secondary: 118, primaryLabel: "22.2M", secondaryLabel: "118 idx" },
          { period: "Aug", primary: 22.7, secondary: 121, primaryLabel: "22.7M", secondaryLabel: "121 idx" },
          { period: "Sep", primary: 23.1, secondary: 125, primaryLabel: "23.1M", secondaryLabel: "125 idx" },
          { period: "Oct", primary: 23.6, secondary: 129, primaryLabel: "23.6M", secondaryLabel: "129 idx" },
          { period: "Nov", primary: 24.0, secondary: 132, primaryLabel: "24.0M", secondaryLabel: "132 idx" },
        ],
      },
      {
        id: "insurance",
        tabLabel: "Consumer Insurance Analytics",
        cadenceBadge: "Weekly Enquiry & MIS Reporting",
        title: "Consumer Insurance Analytics — Weekly Enquiry & MIS Reporting",
        bullets: [
          "Handle weekly Consumer Insurance enquiry analysis and MIS reporting, tracking enquiry volumes, insurer performance, and market shifts across insurance segments.",
          "Built automated, Power BI-style interactive Excel dashboards for top insurers and internal teams using Python (openpyxl, pywin32/COM automation) to remove sharing barriers, cutting weekly analysis and reporting from 2–4 hours down to a few minutes.",
          "Track weekly trends in Consumer Insurance enquiry data to highlight market patterns and support client-facing product discussions.",
          "Set up weekly data validation and member-level quality checks to catch missing or mismatched records and keep all insurer dashboards accurate.",
        ],
        chartTitle: "Weekly Consumer Insurance Enquiry & Audit Pass Rate",
        chartSubtitle: "Sample 10-week cadence across top insurer segments",
        primarySeriesName: "Enquiry Index",
        secondarySeriesName: "QA Match Rate (%)",
        primaryUnit: " pts",
        secondaryUnit: "%",
        chartData: [
          { period: "W01", primary: 114, secondary: 99.4, primaryLabel: "114 pts", secondaryLabel: "99.4%" },
          { period: "W02", primary: 119, secondary: 99.6, primaryLabel: "119 pts", secondaryLabel: "99.6%" },
          { period: "W03", primary: 117, secondary: 99.5, primaryLabel: "117 pts", secondaryLabel: "99.5%" },
          { period: "W04", primary: 124, secondary: 99.8, primaryLabel: "124 pts", secondaryLabel: "99.8%" },
          { period: "W05", primary: 129, secondary: 99.7, primaryLabel: "129 pts", secondaryLabel: "99.7%" },
          { period: "W06", primary: 126, secondary: 99.9, primaryLabel: "126 pts", secondaryLabel: "99.9%" },
          { period: "W07", primary: 134, secondary: 99.8, primaryLabel: "134 pts", secondaryLabel: "99.8%" },
          { period: "W08", primary: 138, secondary: 99.9, primaryLabel: "138 pts", secondaryLabel: "99.9%" },
          { period: "W09", primary: 141, secondary: 100.0, primaryLabel: "141 pts", secondaryLabel: "100.0%" },
          { period: "W10", primary: 146, secondary: 100.0, primaryLabel: "146 pts", secondaryLabel: "100.0%" },
        ],
      },
    ] satisfies TradeLineVertical[],
    chartDisclaimer:
      "Illustrative sample visualization — anonymized dummy data demonstrating reporting style",
  },

  projects: {
    truCortex: {
      id: "trucortex",
      code: "PRJ-ARCH-01",
      title: "TruCortex: AI Knowledge & Governance Layer",
      tenure: "Jan 2026 – Present",
      category: "Enterprise AI Governance Architecture",
      badges: [
        "AI",
        "Bloomfire Synapse AI",
        "GuardLLM",
        "Text-to-SQL",
        "RBAC",
        "PII Masking",
        "Audit Logging",
      ],
      highlights: [
        "Designed an enterprise AI knowledge layer connecting 6 teams (Product, Ops, Tech, Analytics, Sales, Governance) into one trusted source, using PII masking and role-based access (RBAC) so users only see approved files.",
        "Planned automated cross-team alerts that flag outdated slides and rule clashes whenever product specs change, aiming to cut file lookup from 15+ minutes to under 1 minute and replace 40+ duplicate decks with 1 master file.",
        "Designed a zero-PII data-dictionary mapper and plain-English Text-to-SQL tool that shows table links and checks joins so analysts can write safe, accurate SQL without live database access.",
      ],
      modules: [
        {
          id: "impact-radar",
          label: "Impact Radar",
          badge: "SPEC CLASH MONITOR",
          headline: "Old Rule vs. New Spec Clash Alert",
          metricPill: "30m+ → ~2m detection target",
          summary:
            "Flags stale slide decks and conflicting business rules across 6 teams automatically upon spec update.",
          rows: [
            { key: "SPEC DELTA", value: "MFI_ENQ_CUTOFF v2.4 updated", status: "alert" },
            { key: "IMPACTED DECKS", value: "40+ duplicate files → 1 Master Deck", status: "verified" },
            { key: "LOOKUP SLA", value: "15+ min → <1 min retrieval target", status: "secure" },
          ],
        },
        {
          id: "roleshield",
          label: "RoleShield",
          badge: "RBAC + PII GUARD",
          headline: "Master Deck View — Live Role Filtering",
          metricPill: "6 Teams · Approved Files Only",
          summary:
            "Enforces slide-level RBAC and PII masking so every function sees only approved material from one source.",
          rows: [
            { key: "PRODUCT ROLE", value: "Full Access (All Specs & Architecture)", status: "verified" },
            { key: "SALES ROLE", value: "Restricted Slides Hidden Live", status: "secure" },
            { key: "GUARDLLM AUDIT", value: "PII Masking Active · Logged", status: "secure" },
          ],
        },
        {
          id: "schemalens",
          label: "SchemaLens",
          badge: "SAFE TEXT-TO-SQL",
          headline: "Safe SQL Join Check — Zero Live DB",
          metricPill: "Zero Live DB · Zero PII",
          summary:
            "Plain-English Text-to-SQL mapper showing verified table links and join keys without touching live PII data.",
          rows: [
            { key: "JOIN PATH", value: "mfi_accounts.acct_key = enq_log.acct_key", status: "verified" },
            { key: "PII EXPOSURE", value: "0 Columns Exposed (Masked Dictionary)", status: "secure" },
            { key: "SYNTAX & FANOUT", value: "Join Cardinality Verified: SAFE", status: "verified" },
          ],
        },
      ] satisfies TruCortexModule[],
    },

    truZero: {
      id: "truzero",
      code: "PRJ-OPS-02",
      title: "TruZero: AI-Powered DataOps Workspace",
      tenure: "Jan 2026 – Present",
      category: "Desktop Big Data & Validation Suite",
      badges: [
        "Python",
        "Spark SQL",
        "HiveQL",
        "DuckDB",
        "Parquet",
        "SQLGlot",
        "SQLite",
        "Plotly",
        "Local LLM",
      ],
      highlights: [
        "Built a desktop DataOps tool combining a Hive/Spark SQL editor, schema catalog, and SSH/SFTP console so analysts can write queries, check table schemas, and manage big data files in one place.",
        "Automated CSV data validation, schema checks, and field mapping using DuckDB and Parquet for fast local analysis, with SQLite logs tracking every validation run.",
        "Added interactive Plotly dashboards and a local LLM assistant for Text-to-SQL and query optimization, helping analysts explore data and speed up slow SQL queries.",
      ],
      sqlSnippet: `-- Spark SQL // MFI Snapshot Audit (SQLGlot Verified)
WITH snapshot_qa AS (
  SELECT member_id,
         COUNT(*) AS record_cnt,
         SUM(CASE WHEN loan_amt IS NULL THEN 1 ELSE 0 END) AS null_amt
  FROM cibil_mfi.monthly_trade_snapshot
  WHERE cycle_dt = '2026-11-30'
  GROUP BY member_id
)
SELECT member_id, record_cnt, null_amt
FROM snapshot_qa
WHERE null_amt > 0
ORDER BY record_cnt DESC;`,
      validationBar: "Validation Run: PASS | DuckDB/Parquet | SQLite Audit Logged",
      telemetryStats: [
        { label: "ENGINE", value: "DuckDB + Parquet" },
        { label: "SQL PARSER", value: "SQLGlot AST OK" },
        { label: "AUDIT LOG", value: "SQLite Recorded" },
        { label: "AI COPILOT", value: "Local LLM Ready" },
      ],
    },
  },

  credentials: {
    certifications: [
      {
        id: "cert-qualcomm",
        issuer: "Qualcomm Academy",
        title: "AI Upskilling Certificate: Technical Foundation",
        year: "2026",
        description:
          "Covered core AI/ML concepts, generative AI workflows, and practical technical foundations for business analytics.",
        credentialCode: "QA-AI-2026",
      },
      {
        id: "cert-transunion",
        issuer: "TransUnion",
        title: "Lean Six Sigma White Belt",
        year: "2026",
        description:
          "Trained in process improvement, root cause analysis, waste reduction, and data quality controls.",
        credentialCode: "TU-LSS-2026",
      },
      {
        id: "cert-deloitte",
        issuer: "Deloitte Australia",
        title: "Data Analytics Virtual Internship",
        year: "2025",
        description:
          "Completed hands-on data analysis, data classification, and business dashboarding case tasks.",
        credentialCode: "DEL-DA-2025",
      },
      {
        id: "cert-aws",
        issuer: "Amazon Web Services (AWS)",
        title: "Cloud Practitioner Essentials; DevOps Tools; Advanced Testing Practices",
        year: "2025",
        description:
          "Covered AWS cloud basics, core services, DevOps workflows, and software testing best practices.",
        credentialCode: "AWS-CP-2025",
      },
      {
        id: "cert-great-learning",
        issuer: "Great Learning",
        title: "Understanding Generative AI and its Impact",
        year: "2025",
        description:
          "Focused on LLM basics, prompt engineering, and practical business uses of Generative AI.",
        credentialCode: "GL-GENAI-2025",
      },
    ] satisfies CertificationItem[],

    awards: [
      {
        id: "award-driveshield",
        rank: "3RD PRIZE",
        title: "3rd Prize in Final Year Project — DRIVESHIELD Smart Safety System",
        venue: "St. Francis Institute of Technology (SFIT), Colloquium ’25",
        year: "2025",
        description: "Ranked Top 3 out of 32 teams for final year engineering project.",
      },
      {
        id: "award-iot-water",
        rank: "4TH PRIZE",
        title: "4th Prize in 3rd Year Project — IoT Water Quality Monitoring",
        venue: "St. Francis Institute of Technology (SFIT), Colloquium ’24",
        year: "2024",
        description: "Built an IoT monitoring solution with actionable data insights.",
      },
    ] satisfies AwardItem[],

    education: {
      degree: "Bachelor of Engineering in Information Technology",
      institution: "St. Francis Institute of Technology (SFIT), Mumbai",
      tenure: "Aug 2021 – May 2025",
      status: "GRADUATED",
    },
  },

  contact: {
    headline: "Trigger a Soft Enquiry — Zero Impact on Your Hiring Timeline",
    subcopy:
      "Connect directly for Data Analyst (Big Data), Credit & Insurance Analytics, SQL/Spark engineering, or Python reporting automation opportunities.",
    email: "sujithmudakala07@gmail.com",
    phone: "+91-91677-60512",
    linkedin: "https://linkedin.com/in/sujithmudakala",
    linkedinLabel: "linkedin.com/in/sujithmudakala",
    location: "Mumbai, India",
  },
};
