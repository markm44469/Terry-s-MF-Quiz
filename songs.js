// The song lists. One song per line: Title|Artist
// Add, remove or change lines freely. The server looks up a preview clip for each one.
const lists = {
  '60s and 70s': `
Bohemian Rhapsody|Queen
Dancing Queen|ABBA
Hotel California|Eagles
Stayin' Alive|Bee Gees
Superstition|Stevie Wonder
Dreams|Fleetwood Mac
Go Your Own Way|Fleetwood Mac
Respect|Aretha Franklin
I Want You Back|The Jackson 5
(I Can't Get No) Satisfaction|The Rolling Stones
Paint It, Black|The Rolling Stones
Hey Jude|The Beatles
Here Comes the Sun|The Beatles
Brown Eyed Girl|Van Morrison
Sweet Caroline|Neil Diamond
Rocket Man|Elton John
Tiny Dancer|Elton John
Heroes|David Bowie
September|Earth, Wind & Fire
I Will Survive|Gloria Gaynor
Le Freak|Chic
Fortunate Son|Creedence Clearwater Revival
Good Vibrations|The Beach Boys
My Girl|The Temptations
Ain't No Mountain High Enough|Marvin Gaye
Jolene|Dolly Parton
Heart of Glass|Blondie
Lovely Day|Bill Withers
More Than a Feeling|Boston
Born to Run|Bruce Springsteen`,
  '80s': `
Billie Jean|Michael Jackson
Like a Prayer|Madonna
Take On Me|a-ha
Sweet Dreams (Are Made of This)|Eurythmics
Livin' on a Prayer|Bon Jovi
Don't Stop Believin'|Journey
Africa|Toto
I Wanna Dance with Somebody|Whitney Houston
Every Breath You Take|The Police
Girls Just Want to Have Fun|Cyndi Lauper
Time After Time|Cyndi Lauper
When Doves Cry|Prince
Wake Me Up Before You Go-Go|Wham!
Careless Whisper|George Michael
Summer of '69|Bryan Adams
Tainted Love|Soft Cell
Don't You (Forget About Me)|Simple Minds
Never Gonna Give You Up|Rick Astley
In the Air Tonight|Phil Collins
Just Like Heaven|The Cure
Blue Monday|New Order
Running Up That Hill|Kate Bush
Sweet Child O' Mine|Guns N' Roses
Pour Some Sugar on Me|Def Leppard
Jump|Van Halen
Hungry Like the Wolf|Duran Duran
Come On Eileen|Dexys Midnight Runners
The Final Countdown|Europe
Eye of the Tiger|Survivor
Walk Like an Egyptian|The Bangles`,
  '90s': `
Smells Like Teen Spirit|Nirvana
Wannabe|Spice Girls
...Baby One More Time|Britney Spears
I Want It That Way|Backstreet Boys
No Scrubs|TLC
Waterfalls|TLC
Wonderwall|Oasis
Creep|Radiohead
Losing My Religion|R.E.M.
You Oughta Know|Alanis Morissette
Black Hole Sun|Soundgarden
Under the Bridge|Red Hot Chili Peppers
Zombie|The Cranberries
Linger|The Cranberries
Don't Speak|No Doubt
Torn|Natalie Imbruglia
MMMBop|Hanson
All Star|Smash Mouth
Semi-Charmed Life|Third Eye Blind
Believe|Cher
Man! I Feel Like a Woman!|Shania Twain
My Heart Will Go On|Celine Dion
Genie in a Bottle|Christina Aguilera
Livin' la Vida Loca|Ricky Martin
Vogue|Madonna
Bitter Sweet Symphony|The Verve
Song 2|Blur
Loser|Beck
Iris|The Goo Goo Dolls
Basket Case|Green Day`,
  '2000s': `
Crazy in Love|Beyoncé
Hey Ya!|OutKast
Mr. Brightside|The Killers
Umbrella|Rihanna
Toxic|Britney Spears
Since U Been Gone|Kelly Clarkson
Complicated|Avril Lavigne
Poker Face|Lady Gaga
Seven Nation Army|The White Stripes
Viva la Vida|Coldplay
Clocks|Coldplay
Rehab|Amy Winehouse
Hips Don't Lie|Shakira
Bye Bye Bye|*NSYNC
SexyBack|Justin Timberlake
I Gotta Feeling|Black Eyed Peas
Crazy|Gnarls Barkley
Fallin'|Alicia Keys
A Thousand Miles|Vanessa Carlton
In the End|Linkin Park
How You Remind Me|Nickelback
Sugar, We're Goin Down|Fall Out Boy
Misery Business|Paramore
Can't Get You Out of My Head|Kylie Minogue
Feel Good Inc.|Gorillaz
I Kissed a Girl|Katy Perry
Sex on Fire|Kings of Leon
You Belong with Me|Taylor Swift
Hot N Cold|Katy Perry
Boulevard of Broken Dreams|Green Day`,
  '2010s': `
Rolling in the Deep|Adele
Someone Like You|Adele
Uptown Funk|Mark Ronson
Shake It Off|Taylor Swift
Blank Space|Taylor Swift
Call Me Maybe|Carly Rae Jepsen
Royals|Lorde
Happy|Pharrell Williams
Shape of You|Ed Sheeran
Get Lucky|Daft Punk
Somebody That I Used to Know|Gotye
Locked Out of Heaven|Bruno Mars
Party Rock Anthem|LMFAO
Firework|Katy Perry
Dancing On My Own|Robyn
Take Me to Church|Hozier
Radioactive|Imagine Dragons
Stressed Out|Twenty One Pilots
Chandelier|Sia
Teenage Dream|Katy Perry
Sorry|Justin Bieber
Can't Feel My Face|The Weeknd
Stay with Me|Sam Smith
What Makes You Beautiful|One Direction
Ho Hey|The Lumineers
Pumped Up Kicks|Foster the People
bad guy|Billie Eilish
thank u, next|Ariana Grande
Problem|Ariana Grande
Wake Me Up|Avicii`,
  '2020s': `
Blinding Lights|The Weeknd
Levitating|Dua Lipa
Don't Start Now|Dua Lipa
drivers license|Olivia Rodrigo
good 4 u|Olivia Rodrigo
As It Was|Harry Styles
Watermelon Sugar|Harry Styles
Anti-Hero|Taylor Swift
Cruel Summer|Taylor Swift
Flowers|Miley Cyrus
Heat Waves|Glass Animals
About Damn Time|Lizzo
Espresso|Sabrina Carpenter
Please Please Please|Sabrina Carpenter
Good Luck, Babe!|Chappell Roan
Pink Pony Club|Chappell Roan
BIRDS OF A FEATHER|Billie Eilish
Texas Hold 'Em|Beyoncé
Bad Habits|Ed Sheeran
Easy On Me|Adele
Stick Season|Noah Kahan
Beautiful Things|Benson Boone
Lose Control|Teddy Swims
Unholy|Sam Smith
Kill Bill|SZA
Rain On Me|Lady Gaga
Butter|BTS
Industry Baby|Lil Nas X
Greedy|Tate McRae
Die With A Smile|Lady Gaga`,
  'Hip-hop and R&B': `
Lose Yourself|Eminem
In da Club|50 Cent
Juicy|The Notorious B.I.G.
California Love|2Pac
Still D.R.E.|Dr. Dre
Gin and Juice|Snoop Dogg
Empire State of Mind|JAY-Z
99 Problems|JAY-Z
HUMBLE.|Kendrick Lamar
Not Like Us|Kendrick Lamar
Hotline Bling|Drake
God's Plan|Drake
Super Bass|Nicki Minaj
Bodak Yellow|Cardi B
Gangsta's Paradise|Coolio
Jump Around|House of Pain
Baby Got Back|Sir Mix-a-Lot
Ms. Jackson|OutKast
Yeah!|USHER
Say My Name|Destiny's Child
We Belong Together|Mariah Carey
Killing Me Softly with His Song|Fugees
Doo Wop (That Thing)|Lauryn Hill
Hot in Herre|Nelly
Get Ur Freak On|Missy Elliott
SICKO MODE|Travis Scott
Mo Money Mo Problems|The Notorious B.I.G.
It Was a Good Day|Ice Cube
Pony|Ginuwine
No Diggity|Blackstreet`,
  'Rock': `
Back in Black|AC/DC
Thunderstruck|AC/DC
Stairway to Heaven|Led Zeppelin
Whole Lotta Love|Led Zeppelin
Another Brick in the Wall, Pt. 2|Pink Floyd
Enter Sandman|Metallica
Nothing Else Matters|Metallica
Everlong|Foo Fighters
Killing in the Name|Rage Against the Machine
Iron Man|Black Sabbath
Crazy Train|Ozzy Osbourne
Dream On|Aerosmith
Free Bird|Lynyrd Skynyrd
Baba O'Riley|The Who
Purple Haze|Jimi Hendrix
Smoke on the Water|Deep Purple
Alive|Pearl Jam
Plush|Stone Temple Pilots
Say It Ain't So|Weezer
All the Small Things|blink-182
Take Me Out|Franz Ferdinand
Do I Wanna Know?|Arctic Monkeys
Last Nite|The Strokes
The Middle|Jimmy Eat World
Welcome to the Black Parade|My Chemical Romance
Barracuda|Heart
I Love Rock 'N Roll|Joan Jett
We Will Rock You|Queen
With or Without You|U2
Sharp Dressed Man|ZZ Top`,
  'Country': `
Friends in Low Places|Garth Brooks
9 to 5|Dolly Parton
Before He Cheats|Carrie Underwood
Ring of Fire|Johnny Cash
Take Me Home, Country Roads|John Denver
The Gambler|Kenny Rogers
On the Road Again|Willie Nelson
Chicken Fried|Zac Brown Band
Wagon Wheel|Darius Rucker
Tennessee Whiskey|Chris Stapleton
Cruise|Florida Georgia Line
Need You Now|Lady A
The House That Built Me|Miranda Lambert
Achy Breaky Heart|Billy Ray Cyrus
You're Still the One|Shania Twain
Any Man of Mine|Shania Twain
Goodbye Earl|The Chicks
Landslide|The Chicks
Love Story|Taylor Swift
Fancy|Reba McEntire
Stand by Your Man|Tammy Wynette
Boot Scootin' Boogie|Brooks & Dunn
Chattahoochee|Alan Jackson
Amarillo by Morning|George Strait
Humble and Kind|Tim McGraw
Breathe|Faith Hill
Follow Your Arrow|Kacey Musgraves
Last Night|Morgan Wallen
A Bar Song (Tipsy)|Shaboozey
Fast Car|Luke Combs`,
};

module.exports = Object.fromEntries(Object.entries(lists).map(([name, text]) => [
  name,
  text.trim().split('\n').map(line => {
    const [title, artist] = line.split('|').map(s => s.trim());
    return { title, artist };
  }),
]));
