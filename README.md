<div align="center">

# 🚀 Escape Maker

### **Get Me Outta This!**

*Your intelligent problem-solving companion that helps you find the perfect escape route from any situation*

[![GitHub](https://img.shields.io/badge/GitHub-View%20on%20GitHub-blue?style=for-the-badge&logo=github)](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME)
[![Lovable](https://img.shields.io/badge/Lovable-Project%20Link-00D9FF?style=for-the-badge)](https://lovable.dev/projects/0915914f-711d-4391-acfa-201458027b3e)
[![n8n](https://img.shields.io/badge/n8n-Workflow%20Automation-FF6D5A?style=for-the-badge)](https://n8n.io)

---

</div>

## 📖 About

**Escape Maker** is a powerful web application designed to help people navigate challenging situations by providing personalized solutions and actionable advice. Built with a modern tech stack, it seamlessly integrates AI-powered problem-solving workflows through n8n automation, delivering a smooth user experience powered by Lovable's intuitive development platform.

### ✨ What Makes It Special

- 🎯 **Intelligent Problem Analysis**: Categorize and analyze problems across multiple domains (Personal, Work, Relationships, Financial, Health & Wellness)
- 🤖 **AI-Powered Solutions**: Leverage n8n workflows to generate personalized escape routes and actionable advice
- 🎨 **Beautiful UI**: Modern, responsive design built with shadcn-ui and Tailwind CSS
- ⚡ **Fast & Efficient**: Built on Vite for lightning-fast development and production builds

---

## 🏗️ Architecture

This project is a unique combination of three powerful technologies:

### 🔗 The Tech Trinity

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Lovable.dev   │ ────▶│  Hard-Coded     │ ────▶│      n8n        │
│  (Frontend UI)  │      │  Integration    │      │  (Backend Logic) │
└─────────────────┘      └─────────────────┘      └─────────────────┘
     React/TS                Webhook Calls         Workflow Automation
```

1. **🎨 Lovable Platform**: Rapid frontend development with React, TypeScript, and shadcn-ui
2. **⚙️ Hard-Coded Logic**: Custom integration layer connecting frontend to backend services
3. **🔄 n8n Workflows**: Automated problem-processing workflows that generate intelligent solutions

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![shadcn-ui](https://img.shields.io/badge/shadcn--ui-Latest-000000?style=flat)

### Backend & Automation
![n8n](https://img.shields.io/badge/n8n-Workflow-FF6D5A?style=flat&logo=n8n&logoColor=white)
![Webhooks](https://img.shields.io/badge/Webhooks-HTTP-FF6D5A?style=flat)

### Development Tools
![ESLint](https://img.shields.io/badge/ESLint-9.32-4B32C3?style=flat&logo=eslint&logoColor=white)
![PostCSS](https://img.shields.io/badge/PostCSS-8.5-DD3A0A?style=flat&logo=postcss&logoColor=white)

</div>

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **bun** (comes with Node.js)
- **n8n** instance running (for backend workflows)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd escape-route-maker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Configure n8n webhook**
   
   Update the webhook URL in `src/components/ProblemForm.tsx`:
   ```typescript
   const response = await fetch("YOUR_N8N_WEBHOOK_URL", {
     // ... rest of the code
   });
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   bun run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in terminal)

---

## 📁 Project Structure

```
escape-route-maker/
├── src/
│   ├── components/          # React components
│   │   ├── Hero.tsx        # Hero section
│   │   ├── ProblemForm.tsx # Main problem submission form
│   │   ├── FeatureCards.tsx # Feature showcase
│   │   └── ui/             # shadcn-ui components
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── assets/             # Static assets
├── public/                 # Public assets
├── package.json            # Dependencies
└── README.md               # You are here! 👋
```

---

## Screenshots

<img width="1911" height="951" alt="Image" src="https://github.com/user-attachments/assets/a776da65-6ca2-4a27-b8fc-5d56c65831ec" />

<img width="1905" height="1019" alt="Image" src="https://github.com/user-attachments/assets/0907e45f-ee5a-4866-9518-293a7fced033" />

<img width="1905" height="1025" alt="Image" src="https://github.com/user-attachments/assets/cebd80d2-f139-4a13-acc3-743d2d86f7cd" />

<img width="1901" height="916" alt="Image" src="https://github.com/user-attachments/assets/95f25846-3625-4559-a736-1406e8cf605a" />

<img width="1899" height="1004" alt="Image" src="https://github.com/user-attachments/assets/6d92687a-295f-4170-a296-af23a4c57fa8" />

## 🎯 Features

- ✅ **Problem Categorization**: Organize problems by type (Personal, Work, Relationships, etc.)
- ✅ **AI-Generated Solutions**: Receive personalized advice through n8n workflows
- ✅ **Responsive Design**: Beautiful UI that works on all devices
- ✅ **Real-time Feedback**: Toast notifications for user actions
- ✅ **Form Validation**: Comprehensive input validation
- ✅ **Dark Mode Ready**: Built with theme support

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 Development Workflow

### Edit Locally
- Clone the repo and make changes in your preferred IDE
- Push changes to GitHub (they'll sync with Lovable automatically)

### Build for Production
```bash
npm run build
# or
bun run build
```

### Preview Production Build
```bash
npm run preview
# or
bun run preview
```

---

## 🔧 Configuration

### n8n Webhook Setup

1. Create an n8n workflow that accepts POST requests
2. Configure the workflow to process problem data
3. Return solutions in JSON format with an `output` field
4. Update the webhook URL in `ProblemForm.tsx`

### Environment Variables

Create a `.env` file in the root directory:
```env
VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook-test/YOUR_WEBHOOK_ID
```



---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Lovable.dev** - For the amazing development platform
- **n8n** - For powerful workflow automation
- **shadcn-ui** - For beautiful, accessible UI components
- **Vite** - For blazing-fast build tooling

---

<div align="center">

### ⭐ If you like this project, give it a star on GitHub!

[![GitHub Repo](https://img.shields.io/badge/GitHub-⭐%20Star%20This%20Repo-black?style=for-the-badge&logo=github)](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME)

**Made with ❤️ using Lovable + n8n + Hard Work**

---

*Need help? Open an issue or start a discussion!*

</div>
