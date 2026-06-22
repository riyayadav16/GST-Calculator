# GST Calculator

A modern, production-ready GST Calculator built with React, Vite, and Vanilla CSS. It provides instant GST Inclusive and Exclusive calculations, a dark/light mode, and local history support.

## Features

- **GST Exclusive & Inclusive Calculations:** Accurately compute GST components.
- **Multiple GST Rates:** Support for 3%, 5%, 12%, 18%, and 28%.
- **Live Calculations:** Get instant results as you type.
- **Dark/Light Mode:** Seamless theme switching with local storage persistence.
- **History Tracking:** Automatically stores your 5 most recent calculations.
- **Web Share & Copy API:** Easily copy or share your calculation details.
- **Responsive UI:** A premium, glassmorphism-based design that looks great on mobile and desktop.

## Technologies Used

- React 18
- Vite
- Vanilla CSS (with CSS Variables & Glassmorphism)
- Lucide React (Icons)

## Installation Steps

1. Clone the repository:
   ```bash
   git clone REPOSITORY_URL
   cd gst-calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## GitHub Upload Steps

To push this repository to GitHub, run the following commands in your terminal:

```bash
git init
git add .
git commit -m "Initial GST Calculator"
git branch -M main
git remote add origin REPOSITORY_URL
git push -u origin main
```
*(Replace `REPOSITORY_URL` with your actual GitHub repository URL)*

## Vercel Deployment Steps

1. **Push to GitHub**: Make sure your code is pushed to your GitHub repository using the steps above.
2. **Log into Vercel**: Go to [Vercel.com](https://vercel.com) and log in with your GitHub account.
3. **Add New Project**: Click on **"Add New..."** > **"Project"**.
4. **Import Repository**: Select the `gst-calculator` repository from your GitHub list and click **Import**.
5. **Configure Project**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Deploy**: Click the **Deploy** button. Vercel will automatically build and deploy your application.

---
Built by **Riya Yadav** ([riyastdnew.com@gmail.com](mailto:riyastdnew.com@gmail.com))
[Built for Digital Heroes](https://digitalheroesco.com)
