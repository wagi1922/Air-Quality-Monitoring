# Air Quality Monitoring Dashboard

A responsive web dashboard designed for real-time visualization of environmental sensor data. This application serves as the frontend interface for an IoT-based air quality monitoring system, fetching live metrics directly from a dedicated backend API.

## 🚀 Key Features

- **Real-time Visualization:** Displays live environmental data including temperature, humidity, CO2/Benzene (MQ-135), and Smoke/Hydrocarbon (MQ-2) levels.
- **Dynamic Status Indicators:** Provides clear air quality status (e.g., BAIK, SEDANG, TIDAK SEHAT) with color-coded alerts.
- **Data Analytics:** Integrated line charts for historical trend analysis of air quality.
- **Performance-Oriented UI:** Built with Next.js, featuring a modern glassmorphism design for optimal user experience.

## 🛠️ Tech Stack

- **Frontend Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Data Fetching:** [Axios](https://axios-http.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons & Components:** [Lucide React](https://lucide.dev/), Custom UI components

## ⚙️ Installation & Setup

1.  **Clone the Repository:**

    ```bash
    git clone https://github.com/wagi1922/Air-Quality-Monitoring.git
    cd Air-Quality-Monitoring
    ```

2.  **Install Dependencies:**

    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 📡 API Integration Note

This dashboard is configured to consume data from a specific IoT backend service.

- **API Endpoint:** The backend URL is hardcoded in `src/app/page.tsx` as `https://api.jalaniotkel4.my.id`.
- **Deployment Note:** As this project was developed for a specific lifecycle/event, the API endpoint is statically defined within the source code. If you intend to redeploy this dashboard for a different backend, please locate the `API_URL` constant in the source files and update it accordingly.

---

_This dashboard serves as the visualization layer for the IoT Monitoring System._
