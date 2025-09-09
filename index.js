const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
{
"video_games":[
    {id: 201, title: "The Witcher 3: Wild Hunt", platform: "PC, Playstation, Xbox", genre: "RPG", release_year: "2015",quantity: "250",publisher: "CD Projekt Red"},
    {id: 202, title: "Grand Theft Auto V", platform: "PC, Playstation, Xbox", genre: "Action-Adventure", release_year: "2013",quantity: "300",publisher: "Rockstar Games"},
    {id: 203, title: "Minecraft", platform: "Multi-platform", genre: "Sandbox", release_year: "2011",quantity: "500",publisher: "Mojang Studios"},
    {id: 204, title: "Red Dead Redemption 2", platform: "PC, Playstation, Xbox", genre: "Action-Adventure", release_year: "2018",quantity: "180",publisher: "Rockstar Games"},
    {id: 205, title: "The Legend os Zelda: Breath of the Wild", platform: "Nintendo Switch", genre: "Action-Adventure", release_year: "2017",quantity: "220",publisher: "Nintendo"},
    {id: 206, title: "Cyberpunk 2077", platform: "PC, Playstation, Xbox", genre: "RPG", release_year: "2020",quantity: "150",publisher: "CD Projekt"},
    {id: 207, title: "Elden Ring", platform: "PC, Playstation, Xbox", genre: "RPG", release_year: "2022",quantity: "190",publisher: "Bandai Namco Entertainment"},
    {id: 208, title: "Stardrew Valley", platform: "Multi-platform", genre: "Simulation RPG", release_year: "2016",quantity: "280",publisher: "ConcernedApe"},
    {id: 209, title: "Animal Crossing: New Horizons", platform: "Nintendo Switch", genre: "Simulation", release_year: "2020",quantity: "175",publisher: "Nintendo"},
    
]
}
app.get("api/developer", (req, res)=> {res.json({Developer: "Ana Lastimoso"})
});
app.get("api/video_games", (req, res)=> {res.json(video_games);
});
app.get("api/video_games/most_released", (req,res)=>{const result = video_games.filter(game=> game.quantity > 200);
    req.json (result);
});
app.get("api/video_games/:id",(req, res) =>{const game = video_games})