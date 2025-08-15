import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app";
import { AuthProvider } from "./auth/auth";

const root = createRoot(document.getElementById("root")!);
root.render(
<React.StrictMode>
<AuthProvider>
<BrowserRouter>
<App />
</BrowserRouter>
</AuthProvider>
</React.StrictMode>
);
script for winwows to

"scripts": {
"build": "rimraf ../infrasturacture/dynamodb-backend/build && cpy \"**/\*\" \"../infrasturacture/dynamodb-backend/build\" --parents --dot --cwd=. --ignore=\"node_modules/**\" --ignore=\".git/\*\*\""
}
