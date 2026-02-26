export interface Ticket {
  id: number;
  title: string;
  clientName?: string;
  board: string;
  epic: string;
  dueDate: string;
  priority: string;
  status: string;
  projectOverview: string[];
  clientRequirements: string[];
  workPerformed: string[];
  skillsRequired: string[];
  team: {
    reporter: string;
    assignedTo: string;
    qaReview: string;
  };
  workflowSummary: string;
  timeline: {
    created: string;
    completed: string;
    finalStatus: string;
  };
}

export const TICKETS: Ticket[] = [
  {
    id: 1,
    title: "ulisespaiz: Edit Small Text in 2 PDFs",
    board: "Gig Task Board",
    epic: "GIG-6",
    dueDate: "November 08, 2025 – 3:38 PM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested a minor text correction in two PDF documents:",
      "• Outpatient Vestibular.pdf",
      "• Outpatient Super Bill.pdf",
      "The issue identified was that Heather’s full last name was not written correctly in the documents. The documents displayed “B.” instead of her complete last name."
    ],
    clientRequirements: [
      "The client requested updating the name from:",
      "• “Heather B.”",
      "To:",
      "• “Heather Besch”",
      "The correction needed to be applied consistently in both PDF files."
    ],
    workPerformed: [
      "Reviewed both PDF documents to locate the incorrect text.",
      "Edited the name field to replace the abbreviated last name with the full last name “Besch.”",
      "Ensured formatting consistency after the correction.",
      "Re-exported and verified both updated PDF files.",
      "Submitted the updated versions for QA review.",
      "Delivered final corrected files as per client requirement."
    ],
    skillsRequired: [
      "PDF Editing",
      "Text Modification in Secured PDFs",
      "Attention to Detail",
      "File Verification & Quality Check",
      "Version Control Handling"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 2,
    title: "suzanne_oasispc: Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "GIG-7",
    dueDate: "November 07, 2025 – 6:30 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The client requested the development and correction of a fillable PDF form based on the document titled “DISC - Participant Workbook.pdf.”",
      "The task required starting from page 8 of the document and ensuring that all required form fields were properly added, corrected, and aligned according to the client’s instructions."
    ],
    clientRequirements: [
      "1. Begin editing from page 8 of the document.",
      "2. Add missing text fields where required.",
      "3. From page 10 onward, add checkboxes for: Strengths, Struggles",
      "4. Review and fix any existing form fields that were misaligned or incorrectly formatted."
    ],
    workPerformed: [
      "Reviewed the document starting from page 8.",
      "Identified missing form fields and added new fillable text fields.",
      "Created and properly aligned checkboxes for Strengths and Struggles from page 10 onward.",
      "Corrected formatting and alignment issues in existing fields.",
      "Conducted internal review and submitted the updated file for QA.",
      "Final version delivered as per client requirements."
    ],
    skillsRequired: [
      "Advanced PDF Form Development",
      "Adobe Acrobat Form Tools",
      "Form Field Creation & Editing",
      "Attention to Detail",
      "Quality Assurance Coordination",
      "Client Revision Handling"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → In Progress → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 3,
    title: "sarahchiro: Fix Alignment and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "GIG-8",
    dueDate: "November 08, 2025 – 6:00 AM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The client requested corrections and enhancements to the document titled “Medication and Diagnosis updates.docx.”",
      "The task involved fixing text alignment issues within table cells and converting the document into a properly functioning fillable PDF form. The client specifically mentioned that there was no need to remake the document from scratch."
    ],
    clientRequirements: [
      "1. Fix alignment of text inside table cells.",
      "2. Ensure proper formatting and consistent spacing.",
      "3. Convert the updated document into a fillable PDF.",
      "4. Do not redesign or recreate the document structure."
    ],
    workPerformed: [
      "Reviewed the Word document for formatting and alignment issues.",
      "Corrected text alignment inside table cells.",
      "Adjusted spacing and formatting for consistency.",
      "Converted the document into a fillable PDF.",
      "Created necessary interactive form fields without altering the original layout.",
      "Submitted the updated file for QA review.",
      "Delivered the final approved version to the client."
    ],
    skillsRequired: [
      "Microsoft Word Formatting",
      "Table Alignment & Layout Correction",
      "PDF Form Development",
      "Adobe Acrobat Form Tools",
      "Attention to Detail",
      "Quality Assurance Coordination"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 4,
    title: "adalicandro: Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "GIG-8",
    dueDate: "November 08, 2025 – 9:00 PM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested the development of a fillable PDF based on the document titled “Business Plan 2026-2.pdf.”",
      "The task involved adding missing interactive form fields, correcting formatting issues, and ensuring proper alignment and functionality across multiple pages of the document."
    ],
    clientRequirements: [
      "1. Add fillable fields in all required grey box areas.",
      "2. Ensure no formatting changes on pages 1, 2, and 9.",
      "3. On Page 7: Add selectable checkmarks (1–5 scale) inside the self-assessment table; Add a text field for: “This is the year ___________ happened.”",
      "4. On Page 14: Add a checkmark option for selecting either Annual or Single Cycle Campaign.",
      "5. Add numeric-only input fields where required (no decimals).",
      "6. Center-align specific fields and ensure consistent font size.",
      "7. Ensure field width matches the width of table cells.",
      "8. Remove multiline options where not required.",
      "9. Disable scroll long text for all text fields.",
      "10. Clear tooltips from all fillable fields.",
      "11. Add quarterly input fields (Q1, Q2, etc.) with 3-month breakdown."
    ],
    workPerformed: [
      "Reviewed the full Business Plan document.",
      "Added all required fillable fields in grey box areas.",
      "Implemented numeric validation for number-only fields.",
      "Adjusted font sizes and field alignment for consistency.",
      "Center-aligned required table fields.",
      "Configured checkbox and selection fields for assessment tables.",
      "Removed multiline property where not required.",
      "Applied internal script to disable scroll long text and remove tooltips.",
      "Ensured proper formatting without altering restricted pages (1, 2, 9).",
      "Submitted revised versions for QA review.",
      "Incorporated feedback and delivered final approved version."
    ],
    skillsRequired: [
      "Advanced PDF Form Development",
      "Field Validation & Scripting",
      "Adobe Acrobat Form Configuration",
      "Table Field Alignment",
      "Checkbox & Selection Setup",
      "Attention to Detail",
      "Revision & QA Handling"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 5,
    title: "danika_chrapko: Remake and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 08, 2025 – 10:00 PM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested a complete redesign and redevelopment of the document titled “New User Onboarding Form.pdf.”",
      "The task involved remaking the document with improved visual styling and then developing it into a fully functional fillable PDF form. The design needed to align with the client’s brand identity using colors from the provided logo."
    ],
    clientRequirements: [
      "1. Remake the entire document layout in Word.",
      "2. Use brand colors from the provided logo.",
      "3. Use: Round checkboxes, Rounded text field boxes.",
      "4. Ensure all content stays properly within document margins.",
      "5. After redesigning in Word, convert the document into a fillable PDF in Adobe Acrobat.",
      "6. Add proper interactive text fields and checkboxes in Acrobat."
    ],
    workPerformed: [
      "Recreated the full document layout in Microsoft Word.",
      "Applied brand colors based on the provided logo.",
      "Designed rounded checkboxes and rounded text field containers.",
      "Ensured all headers, footers, and content remained within proper margins.",
      "Converted the redesigned document into a PDF format.",
      "Developed interactive fillable fields in Adobe Acrobat.",
      "Configured checkboxes and text input fields properly.",
      "Submitted the document for QA review.",
      "Implemented revision feedback and delivered the final approved version."
    ],
    skillsRequired: [
      "Document Redesign & Layout Structuring",
      "Brand Color Application",
      "Microsoft Word Advanced Formatting",
      "PDF Form Development",
      "Adobe Acrobat Form Tools",
      "Attention to Design Consistency",
      "Quality Assurance & Revision Handling"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 6,
    title: "winbymiriam: Remake and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 19, 2025 – 10:00 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "Create a fully interactive and professionally designed Anamnesis Form (Anamnesebogen) for a nutrition consulting service. The form must be elegant, feminine, minimalistic, and aligned with the client’s brand identity.",
      "The final document should be interactive, compact, and visually high-end while maintaining clarity and ease of use. It must function properly in Adobe Acrobat and Apple Preview."
    ],
    clientRequirements: [
      "• Use logo consistently (same size and position on every page)",
      "• Maintain uniform margins and spacing throughout",
      "• Keep layout clean, elegant, and not overcrowded",
      "• Ensure professional alignment of all elements",
      "• Reduce excessive line spacing",
      "• Headings must not break across pages",
      "• Avoid long unnecessary lines (e.g., in “Erkrankungen” section)",
      "• Convert all Yes/No questions into dropdown menus",
      "• If only one answer is allowed → use dropdown instead of checkboxes"
    ],
    workPerformed: [
      "Reorganized and restructured entire body content.",
      "Condensed layout into 2–3 professionally formatted pages.",
      "Maintained original header and footer design.",
      "Improved spacing, typography, and section hierarchy.",
      "Enhanced readability and visual balance.",
      "Created structured fillable fields where necessary.",
      "Generated final Word and matching PDF versions.",
      "Conducted QA review before marking complete."
    ],
    skillsRequired: [
      "Modern Typography (Doulos SIL, Montserrat)",
      "Color Scheme Application (#42200F, #856C41)",
      "Interactive Feature Development",
      "Adobe Acrobat & Apple Preview Compatibility",
      "Client Feedback & Revisions"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 09, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 7,
    title: "sjdeacon84: Remake in Word and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 10, 2025 – 4:06 PM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested the conversion of an Excel-based Initial Care Plan Assessment Form into a professionally formatted Word document and a fully functional fillable PDF.",
      "The purpose was to eliminate the need for printing and allow families to complete the form digitally on phones, tablets, or computers."
    ],
    clientRequirements: [
      "1. Convert the provided Excel spreadsheet into a structured Word document.",
      "2. Add the company logo.",
      "3. Apply proper formatting and layout structure.",
      "4. Ensure clean alignment and professional spacing.",
      "5. Develop a fully interactive fillable PDF.",
      "6. Make the form easy to complete digitally."
    ],
    workPerformed: [
      "Recreated the entire assessment form in Microsoft Word.",
      "Structured content into clear sections for better readability.",
      "Applied consistent formatting, margins, and alignment.",
      "Inserted the company logo in a professional layout position.",
      "Designed structured text fields and form sections.",
      "Converted the document into a fillable PDF.",
      "Added interactive fields including text input, checkboxes, and structured response areas.",
      "Ensured the form works on computers, tablets, and mobile devices."
    ],
    skillsRequired: [
      "Document Formatting & Layout Design",
      "Microsoft Word Advanced Structuring",
      "Excel-to-Word Conversion",
      "Fillable PDF Development",
      "UX Optimization for Digital Forms"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 10, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 8,
    title: "laurieholt: Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 8, 2025 – 11:00 PM",
    priority: "Low",
    status: "Completed",
    projectOverview: [
      "The client requested the development of a fully functional fillable PDF based on the provided Service Agreement – RPM document.",
      "The goal was to accurately place fillable fields according to the client’s highlighted markup and ensure professional layout throughout."
    ],
    clientRequirements: [
      "• Add fillable fields where highlighted in the markup file.",
      "• Insert fields under tables (not on table headers).",
      "• Add additional rows in specific sections (Page 1 and Page 3).",
      "• Fix text field alignment and ensure right-side margins are equal.",
      "• Fix “Price per Visit” and “Annual Price” fields.",
      "• Maintain professional and consistent formatting."
    ],
    workPerformed: [
      "Reviewed client markup document and source reference file.",
      "Inserted all required fillable text fields in appropriate positions.",
      "Added additional rows as requested while maintaining spacing.",
      "Corrected misaligned fields and adjusted right margins.",
      "Fixed table line visibility issue.",
      "Updated pricing fields formatting.",
      "Standardized margins in annual section.",
      "Conducted QA check before final submission."
    ],
    skillsRequired: [
      "PDF Form Development",
      "Adobe Acrobat Form Tools",
      "Attention to Detail",
      "Quality Assurance Coordination"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 08, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 9,
    title: "rogeteharris: Fix Layout Where Needed and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 9, 2025 – 12:30 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The client requested layout corrections and development of a fully functional fillable PDF based on the provided DCDC Candidate Packet for Endorsement 2026 Word document.",
      "The main objective was to correct formatting inconsistencies, ensure professional alignment, standardize logo placement, and convert the file into a clean, properly structured fillable PDF."
    ],
    clientRequirements: [
      "• Fix layout inconsistencies where needed.",
      "• Standardize logo appearance on all pages.",
      "• Ensure logo size and positioning remain consistent.",
      "• Add page numbers in footer.",
      "• Correct text field alignment to right margin.",
      "• Adjust inconsistent line spacing.",
      "• Improve overall visual balance.",
      "• Develop a fully functional fillable PDF."
    ],
    workPerformed: [
      "Corrected document layout inconsistencies.",
      "Standardized logo size and placement across all pages.",
      "Added page numbers in footer section.",
      "Adjusted text fields to align properly with margins.",
      "Fixed uneven spacing and line-height issues.",
      "Balanced layout for consistent visual structure.",
      "Converted Word document into fully interactive fillable PDF.",
      "Conducted QA check to ensure formatting consistency."
    ],
    skillsRequired: [
      "Layout Correction",
      "Logo Standardization",
      "PDF Form Development",
      "Visual Balance Optimization",
      "QA Formatting Consistency"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 09, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 10,
    title: "jcmechanicalllc: Remake File in Word and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 10, 2025 – 12:39 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The client requested updates to an existing Service Ticket and conversion into a fully functional fillable form.",
      "The task involved redesigning the service ticket in Word according to the requested changes and then converting it into a professional, fully interactive fillable PDF."
    ],
    clientRequirements: [
      "1. Update the old service ticket layout.",
      "2. Apply changes based on highlighted annotations.",
      "3. Insert the new company logo.",
      "4. Implement all modifications described in the instruction document.",
      "5. Recreate the file professionally in Microsoft Word.",
      "6. Convert the final version into a fully fillable PDF."
    ],
    workPerformed: [
      "Reviewed original scanned ticket and highlighted change areas.",
      "Studied instruction document for required updates.",
      "Recreated the entire layout in Microsoft Word.",
      "Improved structure, spacing, and alignment.",
      "Inserted updated company logo.",
      "Organized content into clean, structured sections.",
      "Designed proper field layout for digital usability.",
      "Converted document into interactive fillable PDF.",
      "Added text fields, date fields, checkboxes, and structured input sections.",
      "Conducted QA check for alignment and functionality."
    ],
    skillsRequired: [
      "Microsoft Word Redesign",
      "PDF Form Development",
      "Digital Usability Design",
      "Interactive Field Configuration",
      "Alignment & Functionality QA"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 10, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 13,
    title: "Develop Fillable PDFs (API Reports & Timesheet)",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 15, 2025 – 10:01 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The task involved developing fully functional fillable PDFs for multiple technical report documents and a timesheet file.",
      "The objective was to convert static PDF reports into structured, interactive forms while maintaining original formatting and professional layout."
    ],
    clientRequirements: [
      "• Convert all provided PDFs into fillable forms.",
      "• Maintain original document formatting.",
      "• Ensure proper alignment of all fields.",
      "• Develop structured and clearly labeled input areas.",
      "• Ensure usability for technical reporting purposes."
    ],
    workPerformed: [
      "Reviewed each report to identify required input fields.",
      "Created structured text fields for report details, inspection data, technician information, dates, and signatures.",
      "Ensured consistent formatting across all report forms.",
      "Maintained proper margins and alignment.",
      "Developed fillable timesheet with date fields, work hour entries, and signature section.",
      "Verified that all fields function correctly.",
      "Conducted QA testing to ensure clean formatting and usability."
    ],
    skillsRequired: [
      "Technical Report Formatting",
      "PDF Form Development",
      "Adobe Acrobat Form Tools",
      "UX Optimization for Technical Forms",
      "QA Testing & Validation"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 15, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 14,
    title: "designsourcing: Remake and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 17, 2025 – 8:00 PM",
    priority: "Low",
    status: "Completed",
    projectOverview: [
      "The client requested a complete redesign of the provided Food Journal document using a layout inspired by the reference file.",
      "The final output required a professionally designed, multi-page fillable PDF with consistent formatting and a natural visual theme aligned with the brand identity."
    ],
    clientRequirements: [
      "• Redesign document based on inspiration file layout.",
      "• Apply a clean and natural visual theme.",
      "• Use logo colors where appropriate (if professional and visually balanced).",
      "• Page 1 to contain static (non-editable) text only.",
      "• Create structured table layout matching inspiration file.",
      "• Additional pages must duplicate Page 2 exactly.",
      "• Deliver fully functional fillable PDF."
    ],
    workPerformed: [
      "Reviewed Food Journal draft and inspiration file.",
      "Designed clean 2-page master layout.",
      "Applied natural-themed color palette aligned with logo branding.",
      "Selected most suitable logo placement for visual balance.",
      "Structured Page 1 with static formatted content.",
      "Designed Page 2 journal table layout with clearly defined rows and visual separation.",
      "Duplicated Page 2 layout for subsequent pages.",
      "Created fully functional fillable PDF in Adobe Acrobat.",
      "Ensured consistent margins, spacing, and alignment.",
      "Performed QA testing before final submission."
    ],
    skillsRequired: [
      "Creative Document Redesign",
      "Natural Visual Theme Application",
      "Multi-page PDF Development",
      "Adobe Acrobat Form Tools",
      "QA Testing & Symmetry Review"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Revision → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 17, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 15,
    title: "pvh_marketing: Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 18, 2025 – 12:00 PM",
    priority: "Highest",
    status: "Completed",
    projectOverview: [
      "The client requested the development of a fully functional fillable PDF based on the provided BVH Executive Medicals Pre-Registration Form.",
      "The objective was to convert the static PDF into a clean, professionally structured, and interactive form while maintaining the original formatting and layout."
    ],
    clientRequirements: [
      "• Convert the provided PDF into a fillable form.",
      "• Maintain original formatting and structure.",
      "• Ensure proper field alignment and spacing.",
      "• Develop clean and professionally formatted input sections.",
      "• Deliver a fully functional interactive PDF."
    ],
    workPerformed: [
      "Reviewed the original BVH Executive Medicals Pre-Registration Form.",
      "Identified all required input areas.",
      "Created structured form fields including text fields, date fields, contact information fields, and checkboxes.",
      "Ensured consistent alignment of all fields.",
      "Corrected spacing and formatting inconsistencies.",
      "Fixed layout issues identified during QA review.",
      "Conducted functionality testing to ensure proper field behavior.",
      "Submitted revised and finalized fillable PDF."
    ],
    skillsRequired: [
      "Medical Form Structuring",
      "PDF Form Development",
      "Adobe Acrobat Form Tools",
      "QA Layout Consistency",
      "Interactive Field Logic"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → In Progress → QA → Revision → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 18, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 16,
    title: "pattyrausa: Remake and Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "November 19, 2025 – 12:12 AM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested the complete remake of the Medicare Questionnaire 2025 document and conversion into a fully functional fillable PDF form.",
      "The objective was to redesign the existing PDF for improved structure and clarity while maintaining a professional layout suitable for medical documentation."
    ],
    clientRequirements: [
      "• Remake the provided Medicare Questionnaire 2025 PDF.",
      "• Improve layout and formatting where necessary.",
      "• Maintain professional medical document standards.",
      "• Develop a fully functional fillable PDF.",
      "• Ensure proper alignment and clean spacing."
    ],
    workPerformed: [
      "Reviewed the original Medicare Questionnaire 2025 PDF.",
      "Recreated the document layout for improved structure and readability.",
      "Standardized font styles and spacing.",
      "Organized sections clearly for better user flow.",
      "Developed interactive form fields including text fields, date fields, checkboxes, and signature fields.",
      "Ensured proper alignment of all fillable elements.",
      "Conducted QA testing to verify form functionality.",
      "Finalized and delivered professionally structured fillable PDF."
    ],
    skillsRequired: [
      "Medical Document Redesign",
      "PDF Form Development",
      "User Flow Optimization",
      "Adobe Acrobat Form Tools",
      "QA Testing & Validation"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → QA → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "November 19, 2025",
      finalStatus: "Done"
    }
  },
  {
    id: 17,
    title: "alnmar12: Update Form Based on NEW DATA File & Develop Fillable PDF",
    board: "Gig Task Board",
    epic: "N/A",
    dueDate: "January 19, 2026 – 11:30 PM",
    priority: "Medium",
    status: "Completed",
    projectOverview: [
      "The client requested updating an existing Authorization to Release Information form using the newly provided NEW DATA file.",
      "The updated Word document was then required to be converted into a fully functional fillable PDF."
    ],
    clientRequirements: [
      "• Review the existing Word document.",
      "• Compare and update content using the NEW DATA PDF.",
      "• Replace outdated information with new data.",
      "• Maintain professional formatting and layout.",
      "• Develop a fully functional fillable PDF.",
      "• Ensure clean alignment and proper spacing."
    ],
    workPerformed: [
      "Reviewed the existing Word document.",
      "Compared content line-by-line with the NEW DATA file.",
      "Updated text, clauses, and information as required.",
      "Maintained consistent formatting, fonts, and spacing.",
      "Finalized revised Word document.",
      "Converted updated document into a fillable PDF.",
      "Added text fields, date fields, signature fields, and checkboxes.",
      "Ensured proper field alignment and logical tab order.",
      "Conducted QA testing before final delivery."
    ],
    skillsRequired: [
      "Content Comparison & Update",
      "Microsoft Word Formatting",
      "PDF Form Development",
      "Logical Tab Order Configuration",
      "QA Testing & Delivery"
    ],
    team: {
      reporter: "Abdul Saboor",
      assignedTo: "Subhan Babar",
      qaReview: "aniqagulfam35"
    },
    workflowSummary: "To Do → In Progress → QA → Ready to Deliver → Completed",
    timeline: {
      created: "November 07, 2025",
      completed: "January 19, 2026",
      finalStatus: "Done"
    }
  }
];
