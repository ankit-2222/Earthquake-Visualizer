# 🌍 Earthquake Visualizer

An interactive web application that visualizes recent earthquake activity around the world using real-time data from the **USGS Earthquake API**. Built with React, Vite, Tailwind CSS, and React-Leaflet for a clean and modern user experience.

🔗 **[Live Demo →](https://ankit-earthquake-visualizer.netlify.app/)**

## 🔥 Features

* ✅ Interactive world map powered by **Leaflet**
* 🌐 Real-time earthquake data from **USGS API**
* 🎯 Filter earthquakes by **minimum magnitude**
* 📍 Popups with detailed info (location, magnitude, depth, time, link to USGS)
* ⚡ Fast and responsive UI with **React + Vite**
* 🎨 Styled with **Tailwind CSS** for a sleek design
* 🔄 Refresh button to reload latest data

## 🛠️ Tech Stack

* **React** (with Vite)
* **Tailwind CSS**
* **React-Leaflet & Leaflet**
* **USGS Earthquake GeoJSON API**

## 📂 Folder Structure

```
earthquake-visualizer/
├── index.html          # Main entry point
├── vite.config.js      # Vite configuration
├── tailwind.config.cjs # Tailwind setup
├── postcss.config.cjs  # PostCSS setup
├── src/
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # React entry point
│   ├── styles.css      # Tailwind imports & global styles
│   ├── utils/
│   │   └── magToColor.js # Utility for magnitude color coding
│   └── components/
│       └── MapView.jsx # Map component with earthquake markers
└── README.md           # You're reading it!
```

## 🚧 How to Run Locally

1. **Clone this repo**

   ```bash
   git clone https://github.com/ankit-2222/Earthquake-Visualizer.git
   ```

2. **Navigate to the project folder**

   ```bash
   cd Earthquake-Visualizer
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal (e.g. `http://localhost:5173`)


## 📬 Contact

**Developer:** Ankit Mahapatra
📧 [ankitmahapatra8018@gmail.com](mailto:ankitmahapatra8018@gmail.com)
