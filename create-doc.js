const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, HeadingLevel } = require('docx');
const fs = require('fs');

async function createDocument() {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        // Title
        new Paragraph({
          children: [new TextRun({ text: "Jillimay Warehouse", bold: true, size: 48 })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: "Digital Driver Check-In System", bold: true, size: 36 })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: "Business Case for Operations", size: 28, italics: true })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
        }),

        // The Current Problem
        new Paragraph({
          text: "The Current Problem",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({
          children: [new TextRun("When a truck driver arrives at the warehouse, here's what happens today:")],
          spacing: { after: 200 },
        }),
        new Paragraph({ children: [new TextRun("1. Driver fills out a paper form (carrier, customer, pick-up number, destination, etc.)")] }),
        new Paragraph({ children: [new TextRun("2. Paper form is handed to the shipping manager")] }),
        new Paragraph({ children: [new TextRun("3. Manager manually types all the info into a spreadsheet")] }),
        new Paragraph({ children: [new TextRun("4. Manager then goes to the WMS to look up the order and locate the product")] }),
        new Paragraph({ children: [new TextRun("5. Manager tells the driver which bay door to pull into")] }),
        new Paragraph({ children: [new TextRun("6. Manager tracks loading times, operator, and completion manually")], spacing: { after: 200 } }),

        new Paragraph({
          children: [new TextRun({ text: "This process is:", bold: true })],
          spacing: { before: 200 },
        }),
        new Paragraph({ children: [new TextRun("- Time-consuming (manual data entry for every truck)")] }),
        new Paragraph({ children: [new TextRun("- Error-prone (handwriting issues, typos when re-typing)")] }),
        new Paragraph({ children: [new TextRun("- Inefficient (manager is doing clerical work instead of managing)")], spacing: { after: 200 } }),

        new Paragraph({
          children: [
            new TextRun({ text: "Proposed solution: ", bold: true }),
            new TextRun("Hire a clerk to handle the paperwork.")
          ],
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Cost of a clerk: ", bold: true }),
            new TextRun({ text: "~$35,000 - $45,000/year (salary + benefits)", color: "CC0000" })
          ],
          spacing: { after: 400 },
        }),

        // The Better Solution
        new Paragraph({
          text: "The Better Solution: Digital Check-In System",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "Replace the paper form with a tablet at the entrance. Drivers check themselves in.", bold: true })],
          spacing: { after: 200 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "How it works:", bold: true })],
        }),
        new Paragraph({ children: [new TextRun("1. Driver arrives - fills out form on tablet (takes 60 seconds)")] }),
        new Paragraph({ children: [new TextRun("2. Info instantly appears on the manager's dashboard")] }),
        new Paragraph({ children: [new TextRun("3. Manager assigns a bay door with one click")] }),
        new Paragraph({ children: [new TextRun("4. Driver can see their assigned door on a status screen")] }),
        new Paragraph({ children: [new TextRun("5. All times tracked automatically (in, start, out)")] }),
        new Paragraph({ children: [new TextRun("6. Data is stored and exportable - no more spreadsheets")], spacing: { after: 400 } }),

        // Cost Comparison
        new Paragraph({
          text: "Cost Comparison",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),

        // Cost Table
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Option", bold: true })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Year 1 Cost", bold: true })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Ongoing Annual Cost", bold: true })] })] }),
              ],
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph("Hire a Clerk")] }),
                new TableCell({ children: [new Paragraph("$35,000 - $45,000")] }),
                new TableCell({ children: [new Paragraph("$35,000 - $45,000")] }),
              ],
            }),
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Digital System", bold: true })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "$500 - $1,500 (one-time)", bold: true, color: "008800" })] })] }),
                new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "$0 - $50/month", bold: true, color: "008800" })] })] }),
              ],
            }),
          ],
        }),

        new Paragraph({
          children: [new TextRun({ text: "\nDigital system costs:", bold: true })],
          spacing: { before: 300 },
        }),
        new Paragraph({ children: [new TextRun("- Tablet (one-time): $200 - $400 (basic Android/iPad)")] }),
        new Paragraph({ children: [new TextRun("- Tablet stand/mount: $50 - $100")] }),
        new Paragraph({ children: [new TextRun("- Software hosting: $0 - $20/month (free tier available)")] }),
        new Paragraph({ children: [new TextRun("- Optional: TV for waiting area display: $200 - $300")], spacing: { after: 200 } }),

        new Paragraph({
          children: [new TextRun({ text: "Total first year: Under $1,500", bold: true, size: 28 })],
        }),
        new Paragraph({
          children: [new TextRun({ text: "SAVINGS vs. Clerk: $33,500 - $43,500 PER YEAR", bold: true, size: 28, color: "008800" })],
          spacing: { after: 400 },
        }),

        // Additional Benefits
        new Paragraph({
          text: "Additional Benefits",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),

        new Paragraph({ children: [new TextRun({ text: "For the Shipping Manager:", bold: true })] }),
        new Paragraph({ children: [new TextRun("- No more typing in paper forms")] }),
        new Paragraph({ children: [new TextRun("- See all waiting drivers at a glance")] }),
        new Paragraph({ children: [new TextRun("- Track loading times automatically")] }),
        new Paragraph({ children: [new TextRun("- Focus on actual management, not data entry")], spacing: { after: 200 } }),

        new Paragraph({ children: [new TextRun({ text: "For Drivers:", bold: true })] }),
        new Paragraph({ children: [new TextRun("- Faster check-in (no waiting for someone to take their form)")] }),
        new Paragraph({ children: [new TextRun("- Clear confirmation they're in the system")] }),
        new Paragraph({ children: [new TextRun("- Can see when they're assigned a door")], spacing: { after: 200 } }),

        new Paragraph({ children: [new TextRun({ text: "For Operations:", bold: true })] }),
        new Paragraph({ children: [new TextRun("- Digital records (searchable, exportable)")] }),
        new Paragraph({ children: [new TextRun("- Accurate timestamps for performance tracking")] }),
        new Paragraph({ children: [new TextRun("- Data for optimizing dock scheduling")] }),
        new Paragraph({ children: [new TextRun("- Professional appearance to carriers")], spacing: { after: 400 } }),

        // Implementation
        new Paragraph({
          text: "Implementation",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "Timeline: Can be operational within 1-2 weeks", bold: true })],
          spacing: { after: 200 },
        }),
        new Paragraph({ children: [new TextRun({ text: "What's needed:", bold: true })] }),
        new Paragraph({ children: [new TextRun("1. One tablet + stand at driver entrance")] }),
        new Paragraph({ children: [new TextRun("2. Computer to run the dashboard (can use existing)")] }),
        new Paragraph({ children: [new TextRun("3. WiFi connection (already available)")] }),
        new Paragraph({ children: [new TextRun("4. Optional: TV screen in driver waiting area")], spacing: { after: 200 } }),
        new Paragraph({
          children: [new TextRun({ text: "The software is already built and ready for testing.", bold: true, italics: true })],
          spacing: { after: 400 },
        }),

        // Recommendation
        new Paragraph({
          text: "Recommendation",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({
          children: [new TextRun("Instead of spending $35,000+/year on a clerk to manage paper forms, invest under $1,500 one-time in a digital system that:")],
          spacing: { after: 200 },
        }),
        new Paragraph({ children: [new TextRun("- Eliminates manual data entry")] }),
        new Paragraph({ children: [new TextRun("- Reduces errors")] }),
        new Paragraph({ children: [new TextRun("- Saves 30+ hours/week of clerical work")] }),
        new Paragraph({ children: [new TextRun("- Provides better tracking and reporting")] }),
        new Paragraph({
          children: [new TextRun({ text: "- Pays for itself in less than 2 weeks compared to clerk salary", bold: true })],
          spacing: { after: 400 },
        }),

        // Next Steps
        new Paragraph({
          text: "Next Steps",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 },
        }),
        new Paragraph({ children: [new TextRun("1. Review this proposal")] }),
        new Paragraph({ children: [new TextRun("2. Test the working demo (available now)")] }),
        new Paragraph({ children: [new TextRun("3. Decide on tablet hardware")] }),
        new Paragraph({ children: [new TextRun("4. Deploy to production")], spacing: { after: 400 } }),

        // Footer
        new Paragraph({
          children: [new TextRun({ text: "Document prepared for Jillimay Operations Review", italics: true })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 400 },
        }),
      ],
    }],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('Business_Case_Digital_CheckIn.docx', buffer);
  console.log('Word document created: Business_Case_Digital_CheckIn.docx');
}

createDocument();
