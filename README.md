# AI Social Post Generator 🎨✨

A modern web application that uses Gemini AI to generate and customize social media post templates. This project focuses on a powerful frontend experience with AI-driven content creation.

## 📋 Overview

This application provides a seamless way to generate social media content. Users can input a prompt, and the app leverages the Gemini AI through Genkit to create unique text suggestions and post layouts. The entire application is built on the Next.js framework, combining both the frontend and backend logic into a single, cohesive project.

Currently, the app uses local storage for saving designs, making it perfect for rapid prototyping and development.

## ✨ Core Features

-   **🤖 AI-Powered Template Generation**: Generates social media post templates using Gemini AI, based on user prompts.
-   **✍️ AI-Driven Text Suggestions**: Provides AI-generated captions, hashtags, and calls-to-action to accompany your visuals.
-   **🖱️ Drag-and-Drop Layout Editor**: Easily customize post templates with an intuitive drag-and-drop interface.
-   **🎨 Style Customization**: Modify fonts, colors, styles, and add overlays for a high degree of design flexibility.
-   **📥 Content Export**: Supports exporting designs in PNG and JPEG formats for easy sharing.
-   **💻 Local Storage**: Saves generated posts and project metadata directly in your browser for development purposes.

---

## 🛠️ Tech Stack

The project is built with a streamlined, modern tech stack focused on performance and developer experience.

| Category   | Tool / Technology                      |
| ---------- | -------------------------------------- |
| **UI** | Next.js, React, TypeScript, Tailwind CSS |
| **AI** | Google Gemini, Genkit                  |
| **Design** | Poppins Font, Minimalist Icons         |

---

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or newer)
-   [PNPM](https://pnpm.io/installation) (as the package manager)
-   A **Gemini API Key** from [Google AI Studio](https://ai.google.dev/)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/ai-social-post-generator.git](https://github.com/your-username/ai-social-post-generator.git)
    cd ai-social-post-generator
    ```

2.  **Install dependencies:**
    ```sh
    pnpm install
    ```

3.  **Set up environment variables:**
    Create a new file named `.env.local` in the root of the project by copying the example file.
    ```sh
    cp .env.example .env.local
    ```
    Now, open `.env.local` and add your Gemini API Key:
    ```env
    # .env.local
    GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
    ```

4.  **Run the development server:**
    ```sh
    pnpm dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

---

## 🔮 Future Enhancements

This project serves as the foundation for a full-scale, production-ready application. Future plans include:

-   **Full Gemini Image Generation**: Integrating the billed Gemini/Imagen API to generate high-quality, AI-driven images instead of placeholders.
-   **Cloud Infrastructure**: Migrating from local storage to a robust cloud backend with:
    -   **Databases**: PostgreSQL for metadata and Qdrant for vector search.
    -   **Storage**: Cloudflare R2 or AWS S3 for asset storage.
    -   **Containerization**: Using Docker and Kubernetes for scalable deployment.
-   **Billing & Subscriptions**: Adding a payment system to manage user plans.
-   **Advanced ML Integrations**: Incorporating more complex machine learning models for enhanced design suggestions and personalization.
