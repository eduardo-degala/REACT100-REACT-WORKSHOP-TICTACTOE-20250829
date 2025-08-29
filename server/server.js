//CUT&PASTE FROM INSTRUCTIONS

const express = require('express');

const app = express();

app.use(express.static('build'));

module.exports = app;

/*
What this code is doing is creating an express server and telling to use assets 
from the build folder, which is the folder who's contents get populated when you 
run the $ npm run build command and your code gets bundled out into HTML, CSS 
and JS that is suitable for the browser.

Next, express is not already installed in this project and so we are going to 
need to do that. In your terminal execute the command "npm install express"

When that is finished we will need to update our start command in the package.json 
file to use our new server rather than create-react-apps built in method of serving 
up the React app.

Now, we are going to do one thing to preserve create-react-app's current start command 
in case you preferred the way that it worked and would like to take advantage of it in 
the future if you ever come back to this project. To do that we are simply going to 
re-name the command and leave it how it is. In your package.json in the "scripts" section 
change "start" to "cre-start". The "scripts" section should now look like this:

  "scripts": {
    "cre-start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },

npm start, create-react-apps, package.json "scripts" last add:
    "start": "npm run build && node server/index.js",
*/