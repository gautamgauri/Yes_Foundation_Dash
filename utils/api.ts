import { CaseRecordFormDataWithBase64Image } from '../types';

/**
 * Converts a File object to a Base64 encoded string.
 * @param file The File object to convert.
 * @returns A Promise that resolves with the Base64 string, or rejects if an error occurs.
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Simulates an API call to submit case record data to a backend.
 *
 * IMPORTANT: This function is a **conceptual placeholder** for a real backend integration.
 * In a production application, you would replace this simulation with an actual `fetch` or `axios` call
 * to a secure server-side endpoint.
 *
 * Why a server-side endpoint?
 * Directly writing to Google Sheets from a client-side (frontend) application is not secure.
 * It would require exposing sensitive API keys or service account credentials in your frontend code,
 * making them vulnerable to malicious use.
 *
 * Recommended Backend Architecture for Google Sheets Integration:
 * 1.  **Client-side (Frontend - this app):**
 *     *   Collects `CaseRecordFormDataWithBase64Image`.
 *     *   Calls this `submitCaseRecord` function, which would then make an HTTP POST request to your
 *         secure backend endpoint.
 * 2.  **Server-side (Backend - e.g., Google Apps Script Web App, Firebase Function, Netlify Function, Node.js API):**
 *     *   Receives the HTTP POST request from the frontend.
 *     *   **Authenticates securely** with Google APIs (e.g., using a Google Service Account or OAuth 2.0,
 *         where credentials are kept strictly on the server).
 *     *   If `photoEvidence` (Base64 string) is present:
 *         *   Decodes the Base64 string into a file.
 *         *   Uploads the file to Google Drive.
 *         *   Retrieves the shareable URL for the uploaded file.
 *     *   Appends a new row to your designated Google Sheet, including all form data
 *         and the Google Drive URL for the photo.
 *     *   Returns a success or error response to the frontend.
 * 3.  **Google Sheets / Autocrat:**
 *     *   Once data is in Google Sheets, Autocrat (or a similar Google Apps Script automation)
 *         can be configured to trigger automatically on new row additions.
 *     *   It then generates the PDF report and emails it as per your workflow.
 *
 * @param data The case record data, with photo evidence as a Base64 string.
 * @returns A Promise that resolves on successful submission or rejects on error.
 */
export async function submitCaseRecord(data: CaseRecordFormDataWithBase64Image): Promise<void> {
  console.log('--- Simulating Backend API Call ---');
  console.log('Data to be sent to backend:', data);

  // In a real application, replace this with your actual API call:
  // const response = await fetch('YOUR_SECURE_BACKEND_ENDPOINT_URL', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     // Add any necessary authentication tokens (e.g., JWT) here
  //   },
  //   body: JSON.stringify(data),
  // });

  // if (!response.ok) {
  //   const errorData = await response.json();
  //   throw new Error(errorData.message || 'Failed to submit data to backend');
  // }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Simulate a success scenario
  console.log('--- Backend API Call Simulated Successfully ---');
  // If you wanted to simulate an error, you could throw one here:
  // throw new Error('Simulated network error or server issue.');
}
