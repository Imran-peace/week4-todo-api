
necessary installation

1. make a foleder
2. npm init -y to create package.json
3. npm install express
4. npm i --save-dev nodemon to create devdependencies for nodemon
5. touch app.js .gitignore to create app.js and .gitignore file (for linux/macos and gitbash)
6. New-Item app.js, .gitignore -ItemType File (for powershell)
7. echo. > app.js 
   echo. > .gitignore   for command prompt (CMD)
8. Add to the script "start": "node app.js"  -  to be able to use npm start
       "dev": "nodemon app.js".              - to be able to use npm run dev
9. In you .gitignore file, add node_modules/ and .env for our secret file

10. Building the Todo API: GET & POST Routes

11. To run our todo, create environment variable .env and install by doing npm i dotenv
    and add require("dotenv").config

12. port listening and run ur server npm run dev
13. Middleware
14. Testing the API with postman   Ctl + Shift + v to paste in terminal

