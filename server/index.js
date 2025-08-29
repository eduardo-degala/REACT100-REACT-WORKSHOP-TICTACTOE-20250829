//CUT&PASTE FROM INSTRUCTIONS
const server = require('./server.js');

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Server is listening on ${PORT}`));

/*
The variable PORT above is being assigned a value that is 'process.env.PORT' 
(which is the Environmental Variable that Heroku needs us to put in so that it 
can use whichever port it needs to in deployment) OR when that isn't present, 
3000 (which is us specifying that when we are working locally we would like to 
visit our project at http://localhost:3000 ).
*/