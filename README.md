First time setup (one-time)

npm install
npm --prefix server install

Every time you want to run the app
1) Start your local MongoDB service (make sure it’s running).

2) (Optional, but recommended) seed demo accounts:

npm --prefix server run seed

3) Start backend + frontend together:
npm run dev

URLs
•  Frontend: http://localhost:4028/
•  Backend API: http://localhost:5000/api/health

Stop
Press Ctrl + C in the terminal (it stops both, since they run via concurrently).