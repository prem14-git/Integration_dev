# Apify Integration Developer Assignment

A web application that demonstrates integration with the Apify platform, allowing users to fetch available actors, expose their schemas at runtime, and execute actor runs with user-provided inputs.

## 🚀 Features

- **Dynamic Schema Loading**: Fetches actor input schemas at runtime
- **Actor Selection**: Browse and select from your available Apify actors
- **Dynamic Form Generation**: Creates input forms based on actor schemas
- **Real-time Execution**: Execute actors and view results immediately
- **Error Handling**: Comprehensive error feedback and validation
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **APIs**: Apify REST API
- **Architecture**: MERN Stack (MongoDB ready for future expansion)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Apify account with API key

## 🚀 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd Integration_developer
```

### 2. Install backend dependencies
```bash
cd backend
npm install
```

### 3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### 4. Set up environment variables
Create a `.env` file in the backend directory:
```bash
cd ../backend
touch .env
```

Add your configuration:
```env
PORT=5000
NODE_ENV=development
```

## 🏃‍♂️ Running the Application

### Start the backend server
```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`

### Start the frontend development server
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔑 Getting Your Apify API Key

1. Go to [Apify Console](https://console.apify.com/)
2. Navigate to Account → Integrations
3. Copy your API key
4. Use this key in the application

## 🎯 Testing the Application

### Recommended Test Actor
For testing purposes, you can use any of your own actors. If you don't have actors yet:

1. Create a simple actor in Apify Console
2. Or use a public actor (though the app is designed for private actors)

### Test Flow
1. Enter your Apify API key
2. Select an actor from the list
3. View the actor's input schema
4. Fill in the required inputs
5. Execute the actor and view results

## 📁 Project Structure

```
Integration_developer/
├── backend/
│   ├── controllers/
│   │   ├── apify.controller.js
│   │   └── auth.controller.js
│   ├── routes/
│   │   ├── apify.route.js
│   │   └── auth.route.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApiKeyInput.jsx
│   │   │   ├── ActorSelector.jsx
│   │   │   ├── SchemaForm.jsx
│   │   │   └── ExecutionResult.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Backend Routes
- `POST /api/auth/validate` - Validate API key
- `POST /api/apify/actors` - Get user's actors
- `POST /api/apify/actors/:actorId/schema` - Get actor schema
- `POST /api/apify/actors/:actorId/execute` - Execute actor

## 🎨 Design Choices

### Backend Architecture
- **Controller-based structure** following naming conventions
- **Error handling** with proper HTTP status codes
- **API key validation** before each request
- **Async/await** for clean asynchronous code

### Frontend Architecture
- **Component-based** React structure
- **State management** with React hooks
- **Dynamic form generation** based on JSON schemas
- **Responsive design** with Tailwind CSS

### Security Considerations
- API keys are not stored permanently
- CORS enabled for development
- Input validation on both frontend and backend
- Error messages don't expose sensitive information

## 🚀 Future Enhancements

- User authentication and session management
- Actor run history and scheduling
- Advanced input validation
- Result export functionality
- Real-time execution status updates
- Actor performance metrics

## 📝 Notes

- The application is designed for development and testing
- API keys are stored in memory only (not persisted)
- All actor executions are single-run as per requirements
- Schema loading is dynamic and happens at runtime
- Error handling covers network issues, invalid keys, and execution failures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for the Apify Integration Developer Assignment. 