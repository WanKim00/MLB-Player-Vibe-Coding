# MLB Player Vibe Coding
An improved and expanded version of [MLB-Player-Performance-Analytics](https://github.com/WanKim00/MLB-Player-Performance-Analytics), rebuilt with **Cursor Vibe Coding**.  
The original MLB Stats API + Firebase favorites structure is preserved, with an overall UI/UX and usability refresh.

**Live repo:** [github.com/WanKim00/MLB-Player-Vibe-Coding]([https://github.com/WanKim00/MLB-Player-Vibe-Coding](https://main.d3r57uwiu58ubp.amplifyapp.com))

## Screenshots

### Dashboard
<img width="600" alt="image" src="https://github.com/user-attachments/assets/e19287bd-7433-4145-a704-599a943512dc" />

### Favorites
<img width="600" alt="image" src="https://github.com/user-attachments/assets/70137dcc-bcab-4638-b236-701ea7157eb3" />

### Account
<img width="600" alt="image" src="https://github.com/user-attachments/assets/0c4328af-c581-4c62-bc6a-5213c5d01317" />




## Key Changes from Original

### Dashboard (Home)
- Light theme + bento grid layout
- Today's game scores, division standings, player search, MLB news, leaderboards (HR · wins · batting avg)

### UI / UX
- Navy sticky navbar + **MyPlayer** logo
- Improved player/team modal layout and readability
- Cleaned up Favorites player card styles

## Stack
- React 19 + Vite 7
- React Router
- MLB Stats API (`src/services/mlbApi.js`)
- Firebase Auth / Firestore (favorites)

## Getting Started
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

```bash
npm run build   # production build
npm run preview # preview the build
```


## Pages
| Route | Description |
|-------|-------------|
| `/` | Dashboard |
| `/favorites` | Followed players (login required) |
| `/account` | Account settings (login required) |

## Clone & Run
```bash
git clone https://github.com/WanKim00/MLB-Player-Vibe-Coding.git
cd MLB-Player-Vibe-Coding
npm install
npm run dev
```

## License
Follows the license of the original [MLB-Player-Performance-Analytics](https://github.com/WanKim00/MLB-Player-Performance-Analytics) repository.
