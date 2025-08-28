import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import cookieParser from 'cookie-parser';
import bodyParser from 'body-parser';

const port = 5000;
const app = express();
dotenv.config();
app.use(cors(
    // origin = "http//localhost:5173",
    // Credential = true 
));
app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.json());

//Route to fetch lyrics from Lyrics.ovh

app.get("/api/lyrics" , async (req , res) =>{
    const {song , artist} = req.query;
    if(!song || !artist){
        alert("please provide both song and artist name");
       return  res.status(400).json({error : "Please provide both song and artist name"});
        }
      try {
        const response = await axios.get(`https://api.lyrics.ovh/v1/${artist}/${song}`);
        const lyrics = response.data.lyrics;
        if(lyrics){
            res.json({lyrics});
        }
        else{
            res.status(404).json({error:"lyrics not found"});
        }
      } catch (error) {
        console.log("error in fetching the lyrics" + error);
        res.status(500).json({error : "Error in fetching the lyrics"});
      }
    });

    //Route to calculate Typing stats

    app.post("/api/typing-stats" , (req , res) =>{
      const{lyrics , userTyped , timeChosen} = req.body;

      //calculate total words
      const wordTyped= userTyped.split(' ').filter(word => word!= '').length;
     // const lyricsText = lyrics.split(' ').filter(word => word!='').length;

      //calcuating words per minute
      const wpm = Math.round(((wordTyped/timeChosen)*60));

      //calculating accuracy
      const typedText = userTyped.split('');
      const lyricsText = lyrics.split('');
      const totalCharacterTyped = typedText.length;
      const totalCharacter = Math.min(typedText.length , lyricsText.length);
      var correctCharacter = 0;

      for(var i = 0; i<totalCharacterTyped; i++){
        if(lyricsText[i] == typedText[i]){
            correctCharacter++;
        }
      }

      const accuracy = ((correctCharacter/totalCharacterTyped)*100).toFixed(2);
      
      res.json({
        wpm,
        accuracy,
        totalCharacterTyped : totalCharacterTyped,
        timeChosen
      })


    });



app.listen(port , ()=>{
    console.log("server running on port 5000");
})