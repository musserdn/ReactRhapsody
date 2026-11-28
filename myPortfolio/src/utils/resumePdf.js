const MARGIN = 28;
const PAGE_WIDTH = 612;

function addWrappedText(pdf, text, x, y, maxWidth, lineHeight, size = 8) {
  pdf.setFontSize(size);
  const lines = pdf.splitTextToSize(text, maxWidth);
  pdf.text(lines, x, y);
  return y + lines.length * lineHeight;
}

export async function generateResumePdf() {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter",
    compress: true,
  });

  pdf.setTextColor(32, 37, 34);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  pdf.text("Dan Musser", MARGIN, 38);

  pdf.setFont("helvetica", "normal");
  let y = 53;
  y = addWrappedText(
    pdf,
    "Product leader with 10+ years of experience connecting business strategy, operational expertise, and technology to deliver measurable business results. Experienced in enterprise product management, warehouse operations, technical delivery, and cross-functional leadership.",
    MARGIN,
    y,
    PAGE_WIDTH - MARGIN * 2,
    10,
    8.5,
  );

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.text("Minneapolis, MN  |  /musserdn", MARGIN, y + 5);
  y = y + 21;

  pdf.setDrawColor(216, 222, 213);
  pdf.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);

  const leftWidth = 190;
  const rightX = MARGIN + leftWidth + 18;
  const rightWidth = PAGE_WIDTH - MARGIN - rightX;
  let leftY = y + 16;
  let rightY = y + 16;

  pdf.setTextColor(32, 37, 34);

  const leftSection = (title, contentHeight) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    leftY = addWrappedText(pdf, title, MARGIN, leftY, leftWidth, 10, 9);
    leftY += 3;
    pdf.setFont("helvetica", "normal");
    return contentHeight;
  };

  leftSection("Core Capabilities");
  pdf.setFontSize(7);
  const capabilities = [
    "Product Strategy",
    "Product Management",
    "Product Operations",
    "Warehouse Management",
    "Inventory Management",
    "Operational Excellence",
    "Stakeholder Management",
    "Cross-Functional Leadership",
    "Data-Driven Decision Making",
    "Technical Delivery",
    "Process Improvement",
    "Agile Product Development",
  ];
  capabilities.forEach((item) => {
    leftY = addWrappedText(pdf, `• ${item}`, MARGIN, leftY, leftWidth, 8.2, 7);
  });
  leftY += 7;

  leftSection("Technology");
  pdf.setFontSize(7);
  [
    "SAP",
    "Warehouse Management Systems",
    "SQL",
    "Microservices",
    "REST APIs",
    "Insomnia",
    "Jira",
    "Confluence",
    "Kibana",
    "Grafana",
    "ServiceNow",
    "Maximo",
    "Workday",
    "Smartsheet",
    "UI/UX",
    "Product Analytics",
    "Product Health Metrics",
  ].forEach((item) => {
    leftY = addWrappedText(pdf, `• ${item}`, MARGIN, leftY, leftWidth, 8.2, 7);
  });
  leftY += 7;

  leftSection("Certifications");
  pdf.setFontSize(7);
  [
    [
      "Artificial Intelligence: Implications for Business Strategy",
      "MIT Sloan Executive Education",
    ],
    ["Full Stack Web Development Certificate", "University of Minnesota"],
    ["Certified Professional in Agile Product Ownership", "ICAgile"],
    ["Certified Scrum Product Owner (CSPO)", "Scrum Alliance"],
  ].forEach(([title, issuer]) => {
    pdf.setFont("helvetica", "bold");
    leftY = addWrappedText(pdf, title, MARGIN, leftY, leftWidth, 8.2, 7);
    pdf.setFont("helvetica", "normal");
    leftY = addWrappedText(pdf, issuer, MARGIN, leftY, leftWidth, 8.2, 6.7);
    leftY += 3;
  });
  leftY += 4;

  leftSection("Education");
  pdf.setFontSize(7);
  leftY = addWrappedText(
    pdf,
    "Master of Public Health",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "Environmental Health Sciences",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "University of Minnesota, Twin Cities",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "GPA: 3.9 / 4.0",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY += 4;
  leftY = addWrappedText(
    pdf,
    "Bachelor of Science",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "Chemical Engineering",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "University of Minnesota Duluth",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );
  leftY = addWrappedText(
    pdf,
    "GPA: 3.2 / 4.0",
    MARGIN,
    leftY,
    leftWidth,
    8.2,
    7,
  );

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  rightY = addWrappedText(
    pdf,
    "Professional Experience",
    rightX,
    rightY,
    rightWidth,
    11,
    10,
  );
  rightY += 4;

  const jobs = [
    [
      "Target",
      "Senior Product Manager, Warehouse Management",
      "April 2022 - Present",
      [
        "Lead product initiatives focused on inventory location accuracy, operational efficiency, and warehouse safety.",
        "Improve inventory audit processes through automated and investigative approaches.",
        "Partner with business stakeholders and engineering teams to deliver scalable solutions.",
        "Improve visibility into warehouse space, capacity, and utilization.",
        "Use product health measures to guide prioritization and improvement.",
        "Support legacy system deprecation and technical improvements.",
      ],
    ],
    [
      "Target",
      "Lead Business Partner, Assets Protection Technology",
      "June 2019 - April 2022",
      [
        "Led technology initiatives supporting assets protection, shortage reduction, safety, and store security.",
        "Developed camera replacement strategies across approximately 160,000 cameras.",
        "Supported video technology for guest counting and real-time safety alerts.",
        "Improved technology reliability and aligned investments across partners.",
      ],
    ],
    [
      "Target",
      "Senior Program Owner, Property Management",
      "August 2014 - June 2019",
      [
        "Managed asset lifecycle and property technology initiatives across a large retail environment.",
        "Supported a capital investment program exceeding $30 million.",
        "Used data analysis and predictive modeling to improve preventative maintenance decisions.",
        "Managed vendor performance and coordinated cross-functional partners.",
      ],
    ],
    [
      "Bay West",
      "Environmental Engineering",
      "7 years",
      [
        "Built an analytical and systems-oriented foundation before transitioning into enterprise operations, technology, and product leadership.",
      ],
    ],
  ];

  jobs.forEach(([company, role, dates, bullets]) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7);
    rightY = addWrappedText(pdf, company, rightX, rightY, rightWidth, 8, 7);
    pdf.setFontSize(8);
    rightY = addWrappedText(pdf, role, rightX, rightY, rightWidth, 9, 8);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    rightY = addWrappedText(pdf, dates, rightX, rightY, rightWidth, 8, 7);
    rightY += 2;
    bullets.forEach((bullet) => {
      rightY = addWrappedText(
        pdf,
        `• ${bullet}`,
        rightX,
        rightY,
        rightWidth,
        8.2,
        7,
      );
    });
    rightY += 5;
  });

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  rightY = addWrappedText(
    pdf,
    "Leadership Approach",
    MARGIN,
    Math.max(rightY, leftY) + 8,
    PAGE_WIDTH - MARGIN * 2,
    10,
    9,
  );
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.5);
  addWrappedText(
    pdf,
    "I start with the problem, use data to inform decisions, and make trade-offs explicit. I bring business and engineering partners together around clear priorities, practical solutions, and measurable outcomes. My combination of operational experience and technical fluency helps me connect strategic direction with execution in complex enterprise environments.",
    MARGIN,
    rightY + 3,
    PAGE_WIDTH - MARGIN * 2,
    9,
    7.5,
  );

  pdf.save("Dan_Musser-Resume.pdf");
}
