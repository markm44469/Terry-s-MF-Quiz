# Terry's MF Quiz

Multiplayer music trivia for phones. Everyone hears the same clip, then names the song and the artist. Each is worth one point, however quickly you answer. The clip plays for up to 10 seconds, then there are 20 more seconds to answer. You can also answer while it plays.

## Put it online (free, about 10 minutes)

1. Sign in at github.com, create a new repository, and choose "uploading an existing file".
2. Drag in all the files from this folder, then press "Commit changes".
3. Sign in at render.com with GitHub. Press New, then Web Service, and pick the repository.
4. Set Build Command to `npm install`, Start Command to `npm start`, and Instance Type to Free. Press Deploy.
5. Render gives you a web address. Open it on your phone, start a room and press Invite.

Render's free plan sleeps after 15 minutes without visitors, and takes about a minute to wake. Open the address shortly before you play. A restart closes any open rooms.

## Try it on your own computer

With Node 18 or newer installed, run `node server.js` in this folder and open http://localhost:3000.

## Change the songs

Edit `songs.js`. Songs sit under their decade, one per line, as `Title|Artist|Genre, Genre`. A new decade heading or genre name becomes a new choice in the game. If no clip can be found for a song, the game skips it.

Each phone remembers the last 800 songs it heard. When its owner hosts a game, those songs go to the back of the line.

## Change the trash talk

The quick lines are in the `TAUNTS` list in `server.js`.

## Settings

Clip lengths and answer time are on the `CLIPS` and `ANSWER` line near the top of `server.js`.

Set the environment variable `STORE` to a two-letter country code (such as `CA` or `GB`) to use that country's iTunes catalogue. The default is `US`.

## About the music

Clips are 30-second previews streamed from Apple's iTunes Search API, with Deezer as a backup. No audio is stored here. Read both services' terms before using this commercially or opening it to the public.
