# Stance Health Web Application - Pages Report

This document outlines the total number of pages in the codebase, describes their visuals and designs, and provides step-by-step instructions on how to navigate to each page when running the application locally.

## Total Pages

There are **8** pages in total in the codebase, mapped to the following routes:

1.  `/` (Home)
2.  `/sports-injury`
3.  `/back-spine`
4.  `/womens-health`
5.  `/knee-pain`
6.  `/booking/flow`
7.  `/booking/intake`
8.  `/booking/modal`

---

## Detailed Page Descriptions

### 1. Home (`/`)
*   **File:** `app/page.tsx`
*   **Description:** The landing page for Stance Health. It dynamically renders different "concepts" (themes) based on the `concept` URL parameter. These themes are: `neo-human` (default), `championship`, `blueprint`, `bio-scanner`, and `kinetic-flow`.
*   **Visuals & Design:** Depending on the selected concept, the design ranges from dark, high-contrast, cyberpunk-inspired visuals (`neo-human`, `bio-scanner`) to clean, blueprint-style layouts (`blueprint`). Each concept relies heavily on striking typography (fonts like 'Unbounded', 'Montserrat'), uppercase tracking, and distinctive accent colors (e.g., lime green `#ddfe71`, bright orange `#fe7833`, or light blue `#addcec`). The page typically features a hero section, an overview of the science/technology used, and links to specific injury/health sections and booking modals.

### 2. Sports Injury (`/sports-injury`)
*   **File:** `app/sports-injury/page.tsx`
*   **Description:** A dedicated page focusing on sports-related injuries and rehabilitation. It utilizes a generic `ConceptLayout` component to maintain design consistency with the overall selected theme.
*   **Visuals & Design:** Inherits its design from the `ConceptLayout`, applying a dark theme (concept 4). It displays content related to elite sports rehab, return-to-play metrics, and technologies like VALD ForceDecks and RunScribe. Expect bold typography, dark backgrounds, and strong action-oriented messaging.

### 3. Back & Spine (`/back-spine`)
*   **File:** `app/back-spine/page.tsx`
*   **Description:** A specific page detailing treatments and recovery for back and spine issues. Like the sports injury page, it uses the `ConceptLayout`.
*   **Visuals & Design:** Follows a dark theme (concept 2). Visually, it focuses on spinal rehabilitation content, emphasizing precision and data-driven recovery. The layout is structured to highlight non-surgical management, posture optimization, and core stability through clear, easily readable text against dark backgrounds.

### 4. Women's Health (`/womens-health`)
*   **File:** `app/womens-health/page.tsx`
*   **Description:** Focused on specialized pelvic health and recovery for women. Similar to the Home page, it renders different concept components (`ChampionshipPelvic`, `BlueprintPelvic`, etc.) based on the URL parameter.
*   **Visuals & Design:** The visual style shifts based on the active concept but generally aims for a specialized, empowering aesthetic. Content includes evidence-based pelvic floor strengthening and postpartum recovery, presented with the same high-impact typography and targeted color schemes as the main concepts.

### 5. Knee Pain (`/knee-pain`)
*   **File:** `app/knee-pain/page.tsx`
*   **Description:** A page dedicated to science-backed knee rehab.
*   **Visuals & Design:** Employs the `ConceptLayout` (concept 1). The design centers on presenting advanced gait analysis and targeted strength protocols. It uses a structured layout to emphasize the seriousness of the rehabilitation process, featuring high contrast and clear calls to action.

### 6. Booking Flow (`/booking/flow`)
*   **File:** `app/booking/flow/page.tsx`
*   **Description:** Represents a loading or processing state during the booking journey.
*   **Visuals & Design:** A very distinct, dark-themed page. It features a solid black background with a lime green progress bar at the top. The central content is highly stylized, using uppercase, italicized text ("CALIBRATING YOUR PROTOCOL") and a glowing effect. It conveys a high-tech, futuristic feel, suggesting the "AI is analyzing your intake data".

### 7. Booking Intake (`/booking/intake`)
*   **File:** `app/booking/intake/page.tsx`
*   **Description:** The initial form for gathering patient details and primary concerns.
*   **Visuals & Design:** Contrasts sharply with the dark themes, using a light cream background (`#fbf9ed`) and dark navy text (`#132644`). It uses the 'Montserrat' font for a clean, clinical yet modern look. The form inputs are minimalist (bottom borders only), and selection buttons use bold outlines. Orange (`#fe7833`) is used as a vibrant accent color for highlights and hover states.

### 8. Booking Modal (`/booking/modal`)
*   **File:** `app/booking/modal/page.tsx`
*   **Description:** A full-screen modal interface for selecting appointment types and dates.
*   **Visuals & Design:** A dark, sophisticated overlay. The background is nearly black with a subtle, blurred lime green glow in the corner. The content area is bordered with a slight transparency. It presents options for "Initial Assessment" and "Performance Session" in selectable boxes that highlight green on hover. It includes a minimalist calendar grid for date selection, culminating in a bright lime "Confirm Appointment" button.

---

## Step-by-Step Navigation Instructions

To view these pages, you first need to run the application locally.

### Prerequisites
1.  Ensure you have Node.js and npm installed.
2.  Open your terminal.
3.  Navigate to the project root directory (`cd stance-health-web`).
4.  Install dependencies: `npm install`
5.  Start the development server: `npm run dev`

The application will be running at **http://localhost:3000**.

### How to Navigate

1.  **Home Page:**
    *   Open your browser and go to `http://localhost:3000/`.
    *   *Note on Concepts:* To view different visual themes on the home page, append the `?concept=` query parameter to the URL. For example:
        *   `http://localhost:3000/?concept=championship`
        *   `http://localhost:3000/?concept=blueprint`
        *   `http://localhost:3000/?concept=bio-scanner`
        *   `http://localhost:3000/?concept=kinetic-flow`
        *   `http://localhost:3000/?concept=neo-human` (Default)

2.  **Specific Condition Pages:**
    *   From the Home page, you can use the main navigation menu (usually located at the top or within the content sections) to click on the respective links.
    *   Alternatively, type the URLs directly:
        *   **Sports Injury:** `http://localhost:3000/sports-injury`
        *   **Back & Spine:** `http://localhost:3000/back-spine`
        *   **Knee Pain:** `http://localhost:3000/knee-pain`
        *   **Women's Health:** `http://localhost:3000/womens-health` (This page also accepts the `?concept=` parameter like the Home page).

3.  **Booking Pages:**
    *   You can typically access the booking flow by clicking "Book Now" or similar Call to Action (CTA) buttons scattered across the Home and specific condition pages.
    *   Alternatively, type the URLs directly to view each step:
        *   **Booking Modal:** `http://localhost:3000/booking/modal`
        *   **Booking Intake:** `http://localhost:3000/booking/intake`
        *   **Booking Flow (Processing):** `http://localhost:3000/booking/flow`
