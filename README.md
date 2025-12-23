# MECH Quote Generator

A professional, pixel-perfect quotation generator web application for design studios. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Pixel-Perfect Design**: Matches reference quotation design exactly
- **Live Preview**: Real-time preview as you edit
- **PDF Export**: High-quality PDF export with selectable text
- **PNG Export**: High-resolution image export (3x DPI)
- **Auto-Save**: Local storage persistence
- **Responsive Editor**: Clean, intuitive input panel
- **Auto-Calculations**: Automatic subtotal and total calculations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Export Libraries**: 
  - `html2canvas` for PNG export
  - Browser print API for PDF export (vector-safe, selectable text)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx             # Main page with editor and preview
│   └── globals.css          # Global styles
├── components/
│   ├── InputPanel.tsx       # Form input component
│   └── QuotationPreview.tsx # Quotation preview component
├── types/
│   └── quotation.ts         # TypeScript types and default data
├── utils/
│   ├── calculations.ts      # Calculation utilities
│   ├── export.ts            # Export functions (PDF/PNG)
│   └── storage.ts           # Local storage utilities
└── package.json
```

## Usage

1. **Edit Quotation**: Use the input panel on the left to edit all quotation fields
2. **Live Preview**: See changes reflected in real-time on the right
3. **Export PDF**: Click "Export PDF" to generate a print-ready PDF
4. **Export PNG**: Click "Export PNG" to generate a high-resolution image

## Features in Detail

### Input Panel

- Project details (title, date, valid until)
- Description (multiline)
- Line items with prices
- Payment terms
- Additional notes
- Issued by/for information

### Export Options

- **PDF**: Uses browser print functionality for vector-safe, selectable text
- **PNG**: High-resolution (3x scale) image export

### Data Persistence

All changes are automatically saved to browser local storage.

## Deployment

This application is ready to deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Connect your Git repository

## Future Enhancements

- Multiple quotation templates
- Currency customization
- Brand customization (logo, colors)
- Section toggles
- User authentication (optional)

## License

Private - Internal tool for design studio use.


