// The song lists, grouped by decade. One song per line: Title|Artist|Genre, Genre
// Add, remove or change lines freely. The server looks up a preview clip for each one.
// Genres in use: Pop, Rock, Hip-hop, R&B and soul, Funk and disco, Country, Dance and electronic. A new genre name becomes a new choice in the game.
const lists = {
  "50s and 60s": `
Respect|Aretha Franklin|R&B and soul
I Want You Back|The Jackson 5|R&B and soul
(I Can't Get No) Satisfaction|The Rolling Stones|Rock
Paint It, Black|The Rolling Stones|Rock
Hey Jude|The Beatles|Rock
Here Comes the Sun|The Beatles|Rock
Brown Eyed Girl|Van Morrison|Rock
Sweet Caroline|Neil Diamond|Pop
Fortunate Son|Creedence Clearwater Revival|Rock
Good Vibrations|The Beach Boys|Rock
My Girl|The Temptations|R&B and soul
Ain't No Mountain High Enough|Marvin Gaye|R&B and soul
Come Together|The Beatles|Rock
Twist and Shout|The Beatles|Rock
Gimme Shelter|The Rolling Stones|Rock
Space Oddity|David Bowie|Rock
Bad Moon Rising|Creedence Clearwater Revival|Rock
Proud Mary|Creedence Clearwater Revival|Rock
Wouldn't It Be Nice|The Beach Boys|Rock
California Dreamin'|The Mamas & The Papas|Pop
Mrs. Robinson|Simon & Garfunkel|Pop
The Sound of Silence|Simon & Garfunkel|Pop
House of the Rising Sun|The Animals|Rock
You Really Got Me|The Kinks|Rock
Light My Fire|The Doors|Rock
Suspicious Minds|Elvis Presley|Pop
Son of a Preacher Man|Dusty Springfield|Pop, R&B and soul
These Boots Are Made for Walkin'|Nancy Sinatra|Pop
I'm a Believer|The Monkees|Pop
Daydream Believer|The Monkees|Pop
Spirit in the Sky|Norman Greenbaum|Rock
Whole Lotta Love|Led Zeppelin|Rock
Purple Haze|Jimi Hendrix|Rock
My Generation|The Who|Rock
All Along the Watchtower|Jimi Hendrix|Rock
Hey Joe|Jimi Hendrix|Rock
Ring of Fire|Johnny Cash|Country
Stand by Your Man|Tammy Wynette|Country
I Walk the Line|Johnny Cash|Country
Folsom Prison Blues|Johnny Cash|Country
Crazy|Patsy Cline|Country
Walkin' After Midnight|Patsy Cline|Country
Hey, Good Lookin'|Hank Williams|Country
Mama Tried|Merle Haggard|Country
Wichita Lineman|Glen Campbell|Country
I Heard It Through the Grapevine|Marvin Gaye|R&B and soul
Think|Aretha Franklin|R&B and soul
Chain of Fools|Aretha Franklin|R&B and soul
I Got You (I Feel Good)|James Brown|R&B and soul, Funk and disco
(Sittin' On) The Dock of the Bay|Otis Redding|R&B and soul
Stand by Me|Ben E. King|R&B and soul
Stop! In the Name of Love|The Supremes|R&B and soul
You Can't Hurry Love|The Supremes|R&B and soul
Ain't Too Proud to Beg|The Temptations|R&B and soul
Soul Man|Sam & Dave|R&B and soul
Mustang Sally|Wilson Pickett|R&B and soul
Downtown|Petula Clark|Pop
Build Me Up Buttercup|The Foundations|Pop, R&B and soul
Be My Baby|The Ronettes|Pop
Oh, Pretty Woman|Roy Orbison|Pop, Rock
Crying|Roy Orbison|Pop
Runaway|Del Shannon|Pop
Big Girls Don't Cry|Frankie Valli & The Four Seasons|Pop
Can't Take My Eyes Off You|Frankie Valli|Pop
Can't Help Falling in Love|Elvis Presley|Pop
To Sir With Love|Lulu|Pop
It's Not Unusual|Tom Jones|Pop
What a Wonderful World|Louis Armstrong|Pop
Will You Love Me Tomorrow|The Shirelles|Pop, R&B and soul
I Say a Little Prayer|Dionne Warwick|Pop, R&B and soul
Born to Be Wild|Steppenwolf|Rock
White Rabbit|Jefferson Airplane|Rock
Somebody to Love|Jefferson Airplane|Rock
Time of the Season|The Zombies|Rock
Sunshine of Your Love|Cream|Rock
Louie Louie|The Kingsmen|Rock
Wild Thing|The Troggs|Rock
Happy Together|The Turtles|Pop, Rock
In-A-Gadda-Da-Vida|Iron Butterfly|Rock
Dancing in the Street|Martha Reeves & The Vandellas|R&B and soul
I Can't Help Myself (Sugar Pie, Honey Bunch)|Four Tops|R&B and soul
Reach Out I'll Be There|Four Tops|R&B and soul
Tracks of My Tears|Smokey Robinson & The Miracles|R&B and soul
Papa's Got a Brand New Bag|James Brown|R&B and soul, Funk and disco
Everyday People|Sly & The Family Stone|Funk and disco, R&B and soul
Dance to the Music|Sly & The Family Stone|Funk and disco
Green Onions|Booker T. & The M.G.'s|R&B and soul, Funk and disco
Tighten Up|Archie Bell & The Drells|Funk and disco, R&B and soul
King of the Road|Roger Miller|Country
Make the World Go Away|Eddy Arnold|Country
Act Naturally|Buck Owens|Country
I've Got a Tiger by the Tail|Buck Owens|Country
Gentle on My Mind|Glen Campbell|Country
Galveston|Glen Campbell|Country
Harper Valley P.T.A.|Jeannie C. Riley|Country
I Fall to Pieces|Patsy Cline|Country
Jackson|Johnny Cash|Country
Okie from Muskogee|Merle Haggard|Country
Ode to Billie Joe|Bobbie Gentry|Country
D-I-V-O-R-C-E|Tammy Wynette|Country
A Boy Named Sue|Johnny Cash|Country`,
  "70s": `
Bohemian Rhapsody|Queen|Rock
Dancing Queen|ABBA|Pop
Hotel California|Eagles|Rock
Stayin' Alive|Bee Gees|Funk and disco
Superstition|Stevie Wonder|R&B and soul, Funk and disco
Dreams|Fleetwood Mac|Rock
Go Your Own Way|Fleetwood Mac|Rock
Rocket Man|Elton John|Pop
Tiny Dancer|Elton John|Pop
Heroes|David Bowie|Rock
September|Earth, Wind & Fire|Funk and disco
I Will Survive|Gloria Gaynor|Funk and disco
Le Freak|Chic|Funk and disco
Jolene|Dolly Parton|Country
Heart of Glass|Blondie|Pop, Rock
Lovely Day|Bill Withers|R&B and soul
More Than a Feeling|Boston|Rock
Born to Run|Bruce Springsteen|Rock
Let It Be|The Beatles|Rock
Wild Horses|The Rolling Stones|Rock
Mamma Mia|ABBA|Pop
Take a Chance on Me|ABBA|Pop
Waterloo|ABBA|Pop
Don't Stop Me Now|Queen|Rock
Somebody to Love|Queen|Rock
Your Song|Elton John|Pop
Crocodile Rock|Elton John|Pop
Changes|David Bowie|Rock
The Chain|Fleetwood Mac|Rock
Rhiannon|Fleetwood Mac|Rock
Take It Easy|Eagles|Rock
Have You Ever Seen the Rain|Creedence Clearwater Revival|Rock
Bridge Over Troubled Water|Simon & Garfunkel|Pop
Riders on the Storm|The Doors|Rock
Piano Man|Billy Joel|Pop
Just the Way You Are|Billy Joel|Pop
American Pie|Don McLean|Rock
Imagine|John Lennon|Rock
Maggie May|Rod Stewart|Rock
Moondance|Van Morrison|Rock
Cat's in the Cradle|Harry Chapin|Pop
Fire and Rain|James Taylor|Pop
You're So Vain|Carly Simon|Pop
I Feel the Earth Move|Carole King|Pop
Night Moves|Bob Seger|Rock
Carry On Wayward Son|Kansas|Rock
Dust in the Wind|Kansas|Rock
Come Sail Away|Styx|Rock
Don't Fear the Reaper|Blue Öyster Cult|Rock
Band on the Run|Paul McCartney|Rock
Live and Let Die|Paul McCartney|Rock
Heart of Gold|Neil Young|Rock
If You Could Read My Mind|Gordon Lightfoot|Pop
American Woman|The Guess Who|Rock
Rapper's Delight|The Sugarhill Gang|Hip-hop
Stairway to Heaven|Led Zeppelin|Rock
Another Brick in the Wall, Pt. 2|Pink Floyd|Rock
Iron Man|Black Sabbath|Rock
Dream On|Aerosmith|Rock
Free Bird|Lynyrd Skynyrd|Rock
Baba O'Riley|The Who|Rock
Smoke on the Water|Deep Purple|Rock
Barracuda|Heart|Rock
We Will Rock You|Queen|Rock
Highway to Hell|AC/DC|Rock
T.N.T.|AC/DC|Rock
Black Dog|Led Zeppelin|Rock
Kashmir|Led Zeppelin|Rock
Immigrant Song|Led Zeppelin|Rock
Wish You Were Here|Pink Floyd|Rock
Comfortably Numb|Pink Floyd|Rock
Money|Pink Floyd|Rock
Paranoid|Black Sabbath|Rock
War Pigs|Black Sabbath|Rock
Walk This Way|Aerosmith|Rock
Sweet Emotion|Aerosmith|Rock
Sweet Home Alabama|Lynyrd Skynyrd|Rock
Simple Man|Lynyrd Skynyrd|Rock
Won't Get Fooled Again|The Who|Rock
Crazy on You|Heart|Rock
La Grange|ZZ Top|Rock
Runnin' with the Devil|Van Halen|Rock
Rock and Roll All Nite|KISS|Rock
I Was Made for Lovin' You|KISS|Rock
School's Out|Alice Cooper|Rock
The Boys Are Back in Town|Thin Lizzy|Rock
American Girl|Tom Petty & The Heartbreakers|Rock
Blitzkrieg Bop|Ramones|Rock
London Calling|The Clash|Rock
Take Me Home, Country Roads|John Denver|Country
The Gambler|Kenny Rogers|Country
I Will Always Love You|Dolly Parton|Country
Coat of Many Colors|Dolly Parton|Country
Annie's Song|John Denver|Country
Coal Miner's Daughter|Loretta Lynn|Country
Family Tradition|Hank Williams, Jr.|Country
Rhinestone Cowboy|Glen Campbell|Country
The Devil Went Down to Georgia|The Charlie Daniels Band|Country
Signed, Sealed, Delivered (I'm Yours)|Stevie Wonder|R&B and soul, Funk and disco
Sir Duke|Stevie Wonder|R&B and soul, Funk and disco
Isn't She Lovely|Stevie Wonder|R&B and soul, Funk and disco
I Wish|Stevie Wonder|R&B and soul, Funk and disco
What's Going On|Marvin Gaye|R&B and soul
Let's Get It On|Marvin Gaye|R&B and soul
Let's Stay Together|Al Green|R&B and soul
Ain't No Sunshine|Bill Withers|R&B and soul
Lean on Me|Bill Withers|R&B and soul
ABC|The Jackson 5|R&B and soul
I'll Be There|The Jackson 5|R&B and soul
Don't Stop 'Til You Get Enough|Michael Jackson|Pop, R&B and soul, Funk and disco
Rock with You|Michael Jackson|Pop, R&B and soul, Funk and disco
How Deep Is Your Love|Bee Gees|Funk and disco
You Should Be Dancing|Bee Gees|Funk and disco
Night Fever|Bee Gees|Funk and disco
Hot Stuff|Donna Summer|Funk and disco
I Feel Love|Donna Summer|Funk and disco, Dance and electronic
Bad Girls|Donna Summer|Funk and disco
Last Dance|Donna Summer|Funk and disco
Good Times|Chic|Funk and disco
We Are Family|Sister Sledge|Funk and disco
Y.M.C.A.|Village People|Funk and disco
Macho Man|Village People|Funk and disco
Play That Funky Music|Wild Cherry|Funk and disco
Get Down Tonight|KC and the Sunshine Band|Funk and disco
That's the Way (I Like It)|KC and the Sunshine Band|Funk and disco
Brick House|Commodores|R&B and soul, Funk and disco
Easy|Commodores|R&B and soul, Funk and disco
Boogie Wonderland|Earth, Wind & Fire|Funk and disco
Shining Star|Earth, Wind & Fire|Funk and disco
Superfly|Curtis Mayfield|R&B and soul, Funk and disco
Get Up Offa That Thing|James Brown|R&B and soul, Funk and disco
Jungle Boogie|Kool & The Gang|Funk and disco
Love Train|The O'Jays|R&B and soul, Funk and disco
Car Wash|Rose Royce|Funk and disco
Disco Inferno|The Trammps|Funk and disco
Kung Fu Fighting|Carl Douglas|Funk and disco
Ain't No Stoppin' Us Now|McFadden & Whitehead|Funk and disco
Papa Was a Rollin' Stone|The Temptations|R&B and soul
Midnight Train to Georgia|Gladys Knight & The Pips|R&B and soul
Low Rider|War|Funk and disco
Ring My Bell|Anita Ward|Funk and disco
Got to Be Real|Cheryl Lynn|Funk and disco
Autobahn|Kraftwerk|Dance and electronic
Trans-Europe Express|Kraftwerk|Dance and electronic
Cars|Gary Numan|Dance and electronic, Rock
Supernature|Cerrone|Dance and electronic, Funk and disco
Behind Closed Doors|Charlie Rich|Country
Delta Dawn|Tanya Tucker|Country
Luckenbach, Texas (Back to the Basics of Love)|Waylon Jennings|Country
Mammas Don't Let Your Babies Grow Up to Be Cowboys|Waylon Jennings|Country
Blue Eyes Crying in the Rain|Willie Nelson|Country
Don't It Make My Brown Eyes Blue|Crystal Gayle|Country
Lucille|Kenny Rogers|Country
Kiss an Angel Good Mornin'|Charley Pride|Country
Convoy|C.W. McCall|Country
You Never Even Called Me by My Name|David Allan Coe|Country
Here You Come Again|Dolly Parton|Country, Pop
Thank God I'm a Country Boy|John Denver|Country
The Grand Tour|George Jones|Country
Snowbird|Anne Murray|Country, Pop
Ladies' Night|Kool & The Gang|Funk and disco
Tell Me Something Good|Rufus|Funk and disco
Shake Your Body (Down to the Ground)|The Jacksons|Funk and disco
Flash Light|Parliament|Funk and disco
Give Up the Funk (Tear the Roof Off the Sucker)|Parliament|Funk and disco
Pick Up the Pieces|Average White Band|Funk and disco`,
  "80s": `
Start Me Up|The Rolling Stones|Rock
Billie Jean|Michael Jackson|Pop, R&B and soul
Like a Prayer|Madonna|Pop, Dance and electronic
Take On Me|a-ha|Pop
Sweet Dreams (Are Made of This)|Eurythmics|Pop, Dance and electronic
Livin' on a Prayer|Bon Jovi|Rock
Don't Stop Believin'|Journey|Rock
Africa|Toto|Rock
I Wanna Dance with Somebody|Whitney Houston|Pop, R&B and soul
Every Breath You Take|The Police|Rock
Girls Just Want to Have Fun|Cyndi Lauper|Pop
Time After Time|Cyndi Lauper|Pop
When Doves Cry|Prince|R&B and soul, Funk and disco
Wake Me Up Before You Go-Go|Wham!|Pop
Careless Whisper|George Michael|Pop
Summer of '69|Bryan Adams|Rock
Tainted Love|Soft Cell|Pop, Dance and electronic
Don't You (Forget About Me)|Simple Minds|Rock
Never Gonna Give You Up|Rick Astley|Pop
In the Air Tonight|Phil Collins|Pop
Just Like Heaven|The Cure|Rock
Blue Monday|New Order|Dance and electronic
Running Up That Hill|Kate Bush|Pop
Sweet Child O' Mine|Guns N' Roses|Rock
Pour Some Sugar on Me|Def Leppard|Rock
Jump|Van Halen|Rock
Hungry Like the Wolf|Duran Duran|Pop
Come On Eileen|Dexys Midnight Runners|Pop
The Final Countdown|Europe|Rock
Eye of the Tiger|Survivor|Rock
Walk Like an Egyptian|The Bangles|Pop
Beat It|Michael Jackson|Pop, R&B and soul
Smooth Criminal|Michael Jackson|Pop, R&B and soul
Man in the Mirror|Michael Jackson|Pop, R&B and soul
Material Girl|Madonna|Pop, Dance and electronic
Into the Groove|Madonna|Pop, Dance and electronic
Purple Rain|Prince|R&B and soul, Funk and disco
Kiss|Prince|R&B and soul, Funk and disco
Raspberry Beret|Prince|R&B and soul, Funk and disco
You Give Love a Bad Name|Bon Jovi|Rock
Wanted Dead or Alive|Bon Jovi|Rock
How Will I Know|Whitney Houston|Pop, R&B and soul
Greatest Love of All|Whitney Houston|Pop, R&B and soul
Roxanne|The Police|Rock
Message in a Bottle|The Police|Rock
Last Christmas|Wham!|Pop
Faith|George Michael|Pop
Heaven|Bryan Adams|Rock
Run to You|Bryan Adams|Rock
Against All Odds|Phil Collins|Pop
Rio|Duran Duran|Pop
Girls on Film|Duran Duran|Pop
Manic Monday|The Bangles|Pop
Eternal Flame|The Bangles|Pop
Dancing in the Dark|Bruce Springsteen|Rock
Born in the U.S.A.|Bruce Springsteen|Rock
Jessie's Girl|Rick Springfield|Rock
Maneater|Daryl Hall & John Oates|Pop, R&B and soul
You Make My Dreams|Daryl Hall & John Oates|Pop, R&B and soul
Private Eyes|Daryl Hall & John Oates|Pop, R&B and soul
What's Love Got to Do with It|Tina Turner|Pop, R&B and soul
The Best|Tina Turner|Pop, R&B and soul
Total Eclipse of the Heart|Bonnie Tyler|Pop
Holding Out for a Hero|Bonnie Tyler|Pop
99 Luftballons|Nena|Pop
Safety Dance|Men Without Hats|Pop
Down Under|Men at Work|Rock
Video Killed the Radio Star|The Buggles|Pop
Whip It|DEVO|Rock
Karma Chameleon|Culture Club|Pop
Everybody Wants to Rule the World|Tears for Fears|Pop
Shout|Tears for Fears|Pop
Once in a Lifetime|Talking Heads|Rock
Burning Down the House|Talking Heads|Rock
Need You Tonight|INXS|Rock
Never Tear Us Apart|INXS|Rock
Footloose|Kenny Loggins|Rock
Danger Zone|Kenny Loggins|Rock
Alone|Heart|Rock
The Power of Love|Huey Lewis & The News|Rock
Hip to Be Square|Huey Lewis & The News|Rock
Sledgehammer|Peter Gabriel|Rock
Should I Stay or Should I Go|The Clash|Rock
Heaven Is a Place on Earth|Belinda Carlisle|Pop
I Think We're Alone Now|Tiffany|Pop
Sunglasses at Night|Corey Hart|Rock
I Want to Know What Love Is|Foreigner|Rock
Push It|Salt-N-Pepa|Hip-hop
Walk This Way|Run-DMC|Hip-hop, Rock
It's Tricky|Run-DMC|Hip-hop
The Message|Grandmaster Flash|Hip-hop
Back in Black|AC/DC|Rock
Crazy Train|Ozzy Osbourne|Rock
I Love Rock 'N Roll|Joan Jett|Rock
With or Without You|U2|Rock
Sharp Dressed Man|ZZ Top|Rock
You Shook Me All Night Long|AC/DC|Rock
Master of Puppets|Metallica|Rock
One|Metallica|Rock
Another One Bites the Dust|Queen|Rock
Under Pressure|Queen|Rock
I Still Haven't Found What I'm Looking For|U2|Rock
Where the Streets Have No Name|U2|Rock
Gimme All Your Lovin'|ZZ Top|Rock
Welcome to the Jungle|Guns N' Roses|Rock
Paradise City|Guns N' Roses|Rock
Panama|Van Halen|Rock
Photograph|Def Leppard|Rock
Rock You Like a Hurricane|Scorpions|Rock
We're Not Gonna Take It|Twisted Sister|Rock
Free Fallin'|Tom Petty|Rock
Tom Sawyer|Rush|Rock
The Spirit of Radio|Rush|Rock
Ace of Spades|Motörhead|Rock
9 to 5|Dolly Parton|Country
On the Road Again|Willie Nelson|Country
Amarillo by Morning|George Strait|Country
Islands in the Stream|Kenny Rogers|Country
Always on My Mind|Willie Nelson|Country
All My Ex's Live in Texas|George Strait|Country
He Stopped Loving Her Today|George Jones|Country
Sexual Healing|Marvin Gaye|R&B and soul
Let's Groove|Earth, Wind & Fire|Funk and disco
Super Freak|Rick James|Funk and disco
Give It to Me Baby|Rick James|Funk and disco
Celebration|Kool & The Gang|Funk and disco
Get Down on It|Kool & The Gang|Funk and disco
Funkytown|Lipps, Inc.|Funk and disco
It's Raining Men|The Weather Girls|Funk and disco
I'm Coming Out|Diana Ross|R&B and soul, Funk and disco
Upside Down|Diana Ross|R&B and soul, Funk and disco
Pump Up the Jam|Technotronic|Dance and electronic
Forever and Ever, Amen|Randy Travis|Country
On the Other Hand|Randy Travis|Country
Mountain Music|Alabama|Country
Dixieland Delight|Alabama|Country
Song of the South|Alabama|Country
Elvira|The Oak Ridge Boys|Country
Swingin'|John Anderson|Country
A Country Boy Can Survive|Hank Williams, Jr.|Country
Mama He's Crazy|The Judds|Country
Why Not Me|The Judds|Country
Guitars, Cadillacs|Dwight Yoakam|Country
The Chair|George Strait|Country
Ocean Front Property|George Strait|Country
Highwayman|The Highwaymen|Country
If Tomorrow Never Comes|Garth Brooks|Country
Pancho and Lefty|Willie Nelson|Country
Lookin' for Love|Johnny Lee|Country
Could I Have This Dance|Anne Murray|Country
Killin' Time|Clint Black|Country
Copperhead Road|Steve Earle|Country, Rock
Fight the Power|Public Enemy|Hip-hop
Bring the Noise|Public Enemy|Hip-hop
Straight Outta Compton|N.W.A.|Hip-hop
Express Yourself|N.W.A.|Hip-hop
Paid in Full|Eric B. & Rakim|Hip-hop
Wild Thing|Tone-Lōc|Hip-hop
Funky Cold Medina|Tone-Lōc|Hip-hop
Bust a Move|Young MC|Hip-hop
Just a Friend|Biz Markie|Hip-hop
Parents Just Don't Understand|DJ Jazzy Jeff & The Fresh Prince|Hip-hop
The Breaks|Kurtis Blow|Hip-hop
Planet Rock|Afrika Bambaataa|Hip-hop, Dance and electronic
I Can't Live Without My Radio|LL COOL J|Hip-hop
Going Back to Cali|LL COOL J|Hip-hop
(You Gotta) Fight for Your Right (To Party!)|Beastie Boys|Hip-hop, Rock
No Sleep Till Brooklyn|Beastie Boys|Hip-hop, Rock
Brass Monkey|Beastie Boys|Hip-hop
Me Myself and I|De La Soul|Hip-hop
It Takes Two|Rob Base & DJ EZ Rock|Hip-hop
Children's Story|Slick Rick|Hip-hop
White Lines (Don't Do It)|Grandmaster Flash|Hip-hop
Let Your Backbone Slide|Maestro Fresh Wes|Hip-hop
Just Can't Get Enough|Depeche Mode|Dance and electronic, Pop
Personal Jesus|Depeche Mode|Dance and electronic, Rock
West End Girls|Pet Shop Boys|Dance and electronic, Pop
Always on My Mind|Pet Shop Boys|Dance and electronic, Pop
It's a Sin|Pet Shop Boys|Dance and electronic, Pop
Bizarre Love Triangle|New Order|Dance and electronic
Don't You Want Me|The Human League|Dance and electronic, Pop
Axel F|Harold Faltermeyer|Dance and electronic
Pump Up the Volume|M/A/R/R/S|Dance and electronic
Ride on Time|Black Box|Dance and electronic
You Spin Me Round (Like a Record)|Dead or Alive|Dance and electronic, Pop
Smalltown Boy|Bronski Beat|Dance and electronic, Pop
A Little Respect|Erasure|Dance and electronic, Pop
Chains of Love|Erasure|Dance and electronic, Pop
Let the Music Play|Shannon|Dance and electronic
Back to Life (However Do You Want Me)|Soul II Soul|Dance and electronic, R&B and soul
Together Forever|Rick Astley|Dance and electronic, Pop
Word Up!|Cameo|Funk and disco
She's Strange|Cameo|Funk and disco
Atomic Dog|George Clinton|Funk and disco
You Dropped a Bomb on Me|The Gap Band|Funk and disco
Early in the Morning|The Gap Band|Funk and disco
Jungle Love|Morris Day & The Time|Funk and disco
1999|Prince|Funk and disco, Pop
Let It Whip|Dazz Band|Funk and disco
Forget Me Nots|Patrice Rushen|Funk and disco, R&B and soul
Never Too Much|Luther Vandross|R&B and soul, Funk and disco
I'm So Excited|The Pointer Sisters|Funk and disco, Pop
Jump (For My Love)|The Pointer Sisters|Funk and disco, Pop
All Night Long (All Night)|Lionel Richie|R&B and soul, Pop
Hello|Lionel Richie|R&B and soul, Pop
Nasty|Janet Jackson|R&B and soul, Funk and disco
Control|Janet Jackson|R&B and soul, Funk and disco
Ain't Nobody|Chaka Khan|R&B and soul, Funk and disco
I Feel for You|Chaka Khan|R&B and soul, Funk and disco
Every Little Step|Bobby Brown|R&B and soul
My Prerogative|Bobby Brown|R&B and soul
Saving All My Love for You|Whitney Houston|R&B and soul
Sweet Love|Anita Baker|R&B and soul
Higher Ground|Red Hot Chili Peppers|Funk and disco, Rock`,
  "90s": `
Friday I'm in Love|The Cure|Rock
Smells Like Teen Spirit|Nirvana|Rock
Wannabe|Spice Girls|Pop
...Baby One More Time|Britney Spears|Pop
I Want It That Way|Backstreet Boys|Pop
No Scrubs|TLC|Pop, R&B and soul
Waterfalls|TLC|Pop, R&B and soul
Wonderwall|Oasis|Rock
Creep|Radiohead|Rock
Losing My Religion|R.E.M.|Rock
You Oughta Know|Alanis Morissette|Rock
Black Hole Sun|Soundgarden|Rock
Under the Bridge|Red Hot Chili Peppers|Rock
Zombie|The Cranberries|Rock
Linger|The Cranberries|Rock
Don't Speak|No Doubt|Rock
Torn|Natalie Imbruglia|Pop
MMMBop|Hanson|Pop
All Star|Smash Mouth|Rock
Semi-Charmed Life|Third Eye Blind|Rock
Believe|Cher|Pop, Dance and electronic
Man! I Feel Like a Woman!|Shania Twain|Country, Pop
My Heart Will Go On|Celine Dion|Pop
Genie in a Bottle|Christina Aguilera|Pop
Livin' la Vida Loca|Ricky Martin|Pop
Vogue|Madonna|Pop, Dance and electronic
Bitter Sweet Symphony|The Verve|Rock
Song 2|Blur|Rock
Loser|Beck|Rock
Iris|The Goo Goo Dolls|Rock
Basket Case|Green Day|Rock
Come as You Are|Nirvana|Rock
Lithium|Nirvana|Rock
Say You'll Be There|Spice Girls|Pop
Everybody (Backstreet's Back)|Backstreet Boys|Pop
As Long as You Love Me|Backstreet Boys|Pop
Creep|TLC|Pop, R&B and soul
Don't Look Back in Anger|Oasis|Rock
Champagne Supernova|Oasis|Rock
Karma Police|Radiohead|Rock
Everybody Hurts|R.E.M.|Rock
Ironic|Alanis Morissette|Rock
Hand in My Pocket|Alanis Morissette|Rock
Californication|Red Hot Chili Peppers|Rock
Scar Tissue|Red Hot Chili Peppers|Rock
Dreams|The Cranberries|Rock
Just a Girl|No Doubt|Rock
Jumper|Third Eye Blind|Rock
How's It Going to Be|Third Eye Blind|Rock
That Don't Impress Me Much|Shania Twain|Country, Pop
Because You Loved Me|Celine Dion|Pop
It's All Coming Back to Me Now|Celine Dion|Pop
What a Girl Wants|Christina Aguilera|Pop
Ray of Light|Madonna|Pop, Dance and electronic
When I Come Around|Green Day|Rock
Good Riddance (Time of Your Life)|Green Day|Rock
Buddy Holly|Weezer|Rock
Bullet with Butterfly Wings|The Smashing Pumpkins|Rock
1979|The Smashing Pumpkins|Rock
Today|The Smashing Pumpkins|Rock
What's Up?|4 Non Blondes|Rock
Two Princes|Spin Doctors|Rock
Mr. Jones|Counting Crows|Rock
Runaround|Blues Traveler|Rock
Closing Time|Semisonic|Rock
One Week|Barenaked Ladies|Rock
If I Had $1000000|Barenaked Ladies|Rock
Kiss Me|Sixpence None the Richer|Pop
Lovefool|The Cardigans|Pop
Tubthumping|Chumbawamba|Rock
Barbie Girl|Aqua|Pop
Mambo No. 5|Lou Bega|Pop
Smooth|Santana|Rock
Nothing Compares 2 U|Sinéad O'Connor|Pop
Ice Ice Baby|Vanilla Ice|Hip-hop
U Can't Touch This|MC Hammer|Hip-hop
Macarena|Los del Río|Pop
The Sign|Ace of Base|Pop
All That She Wants|Ace of Base|Pop
I'd Do Anything for Love (But I Won't Do That)|Meat Loaf|Rock
Santeria|Sublime|Rock
What I Got|Sublime|Rock
Fly|Sugar Ray|Rock
Every Morning|Sugar Ray|Rock
Bitch|Meredith Brooks|Rock
Save Tonight|Eagle-Eye Cherry|Rock
You Get What You Give|New Radicals|Rock
3AM|Matchbox Twenty|Rock
Push|Matchbox Twenty|Rock
Un-Break My Heart|Toni Braxton|R&B and soul
Juicy|The Notorious B.I.G.|Hip-hop
California Love|2Pac|Hip-hop
Still D.R.E.|Dr. Dre|Hip-hop
Gin and Juice|Snoop Dogg|Hip-hop
Gangsta's Paradise|Coolio|Hip-hop
Jump Around|House of Pain|Hip-hop
Baby Got Back|Sir Mix-a-Lot|Hip-hop
Say My Name|Destiny's Child|R&B and soul
Killing Me Softly with His Song|Fugees|R&B and soul
Doo Wop (That Thing)|Lauryn Hill|Hip-hop, R&B and soul
Mo Money Mo Problems|The Notorious B.I.G.|Hip-hop
It Was a Good Day|Ice Cube|Hip-hop
Pony|Ginuwine|R&B and soul
No Diggity|Blackstreet|R&B and soul, Funk and disco
Hypnotize|The Notorious B.I.G.|Hip-hop
Big Poppa|The Notorious B.I.G.|Hip-hop
Changes|2Pac|Hip-hop
Dear Mama|2Pac|Hip-hop
Nuthin' But a "G" Thang|Dr. Dre|Hip-hop
Big Pimpin'|JAY-Z|Hip-hop
Bills, Bills, Bills|Destiny's Child|R&B and soul
Fantasy|Mariah Carey|R&B and soul
Always Be My Baby|Mariah Carey|R&B and soul
Ready or Not|Fugees|Hip-hop, R&B and soul
This Is How We Do It|Montell Jordan|R&B and soul
Regulate|Warren G|Hip-hop
Shoop|Salt-N-Pepa|Hip-hop
Whatta Man|Salt-N-Pepa|Hip-hop
Insane in the Brain|Cypress Hill|Hip-hop
O.P.P.|Naughty by Nature|Hip-hop
Hip Hop Hooray|Naughty by Nature|Hip-hop
Mama Said Knock You Out|LL COOL J|Hip-hop
C.R.E.A.M.|Wu-Tang Clan|Hip-hop
Ruff Ryders' Anthem|DMX|Hip-hop
Real Love|Mary J. Blige|R&B and soul
The Boy Is Mine|Brandy|R&B and soul
Return of the Mack|Mark Morrison|R&B and soul
End of the Road|Boyz II Men|R&B and soul
I'll Make Love to You|Boyz II Men|R&B and soul
Thunderstruck|AC/DC|Rock
Enter Sandman|Metallica|Rock
Nothing Else Matters|Metallica|Rock
Everlong|Foo Fighters|Rock
Killing in the Name|Rage Against the Machine|Rock
Alive|Pearl Jam|Rock
Plush|Stone Temple Pilots|Rock
Say It Ain't So|Weezer|Rock
All the Small Things|blink-182|Rock
Learn to Fly|Foo Fighters|Rock
My Hero|Foo Fighters|Rock
Bulls on Parade|Rage Against the Machine|Rock
I Don't Want to Miss a Thing|Aerosmith|Rock
Jeremy|Pearl Jam|Rock
Even Flow|Pearl Jam|Rock
Black|Pearl Jam|Rock
Interstate Love Song|Stone Temple Pilots|Rock
What's My Age Again?|blink-182|Rock
November Rain|Guns N' Roses|Rock
Mary Jane's Last Dance|Tom Petty & The Heartbreakers|Rock
Higher|Creed|Rock
With Arms Wide Open|Creed|Rock
Self Esteem|The Offspring|Rock
Ahead by a Century|The Tragically Hip|Rock
Bobcaygeon|The Tragically Hip|Rock
Friends in Low Places|Garth Brooks|Country
Achy Breaky Heart|Billy Ray Cyrus|Country
You're Still the One|Shania Twain|Country
Any Man of Mine|Shania Twain|Country
Goodbye Earl|The Chicks|Country
Fancy|Reba McEntire|Country
Boot Scootin' Boogie|Brooks & Dunn|Country
Chattahoochee|Alan Jackson|Country
Breathe|Faith Hill|Country
The Dance|Garth Brooks|Country
The Thunder Rolls|Garth Brooks|Country
Callin' Baton Rouge|Garth Brooks|Country
Whose Bed Have Your Boots Been Under?|Shania Twain|Country
Wide Open Spaces|The Chicks|Country
Neon Moon|Brooks & Dunn|Country
Check Yes or No|George Strait|Country
I Like It, I Love It|Tim McGraw|Country
This Kiss|Faith Hill|Country
Should've Been a Cowboy|Toby Keith|Country
Strawberry Wine|Deana Carter|Country
Heads Carolina, Tails California|Jo Dee Messina|Country
Fast as You|Dwight Yoakam|Country
Around the World|Daft Punk|Dance and electronic
Rhythm Is a Dancer|SNAP!|Dance and electronic
The Power|SNAP!|Dance and electronic
Everybody Everybody|Black Box|Dance and electronic
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|Dance and electronic
What Is Love|Haddaway|Dance and electronic
Blue (Da Ba Dee)|Eiffel 65|Dance and electronic
Better Off Alone|Alice Deejay|Dance and electronic
Sandstorm|Darude|Dance and electronic
Praise You|Fatboy Slim|Dance and electronic
The Rockafeller Skank|Fatboy Slim|Dance and electronic
Right Here, Right Now|Fatboy Slim|Dance and electronic
Firestarter|The Prodigy|Dance and electronic
Breathe|The Prodigy|Dance and electronic
Block Rockin' Beats|The Chemical Brothers|Dance and electronic
Porcelain|Moby|Dance and electronic
Show Me Love|Robin S.|Dance and electronic
Be My Lover|La Bouche|Dance and electronic
Mr. Vain|Culture Beat|Dance and electronic
Groove Is in the Heart|Deee-Lite|Dance and electronic
Finally|CeCe Peniston|Dance and electronic
Music Sounds Better with You|Stardust|Dance and electronic
I Like to Move It|Reel 2 Real|Dance and electronic
Get Ready for This|2 Unlimited|Dance and electronic
Insomnia|Faithless|Dance and electronic
Children|Robert Miles|Dance and electronic
Cosmic Girl|Jamiroquai|Funk and disco, Dance and electronic
Virtual Insanity|Jamiroquai|Funk and disco
Canned Heat|Jamiroquai|Funk and disco, Dance and electronic
Give It Away|Red Hot Chili Peppers|Funk and disco, Rock
Are You Gonna Go My Way|Lenny Kravitz|Funk and disco, Rock
It Ain't Over 'Til It's Over|Lenny Kravitz|Funk and disco, R&B and soul
Cream|Prince|Funk and disco
Gett Off|Prince|Funk and disco
My Lovin' (You're Never Gonna Get It)|En Vogue|R&B and soul, Funk and disco
Free Your Mind|En Vogue|Funk and disco, Rock
Poison|Bell Biv DeVoe|R&B and soul
That's the Way Love Goes|Janet Jackson|R&B and soul
Together Again|Janet Jackson|R&B and soul, Dance and electronic
Waiting for Tonight|Jennifer Lopez|Pop, Dance and electronic
On & On|Erykah Badu|R&B and soul
Are You That Somebody|Aaliyah|R&B and soul
I Wanna Be Down|Brandy|R&B and soul
Weak|SWV|R&B and soul
I'm So Into You|SWV|R&B and soul
Nobody Knows|The Tony Rich Project|R&B and soul
Crazy|Seal|Pop, R&B and soul
Kiss from a Rose|Seal|Pop, R&B and soul
Something Like That|Tim McGraw|Country
She Thinks My Tractor's Sexy|Kenny Chesney|Country`,
  "2000s": `
Crazy in Love|Beyoncé|R&B and soul, Pop
Hey Ya!|OutKast|Hip-hop, Funk and disco
Mr. Brightside|The Killers|Rock
Umbrella|Rihanna|Pop, R&B and soul
Toxic|Britney Spears|Pop
Since U Been Gone|Kelly Clarkson|Pop
Complicated|Avril Lavigne|Pop
Poker Face|Lady Gaga|Pop, Dance and electronic
Seven Nation Army|The White Stripes|Rock
Viva la Vida|Coldplay|Rock
Clocks|Coldplay|Rock
Rehab|Amy Winehouse|Pop, R&B and soul
Hips Don't Lie|Shakira|Pop
Bye Bye Bye|*NSYNC|Pop
SexyBack|Justin Timberlake|Pop, R&B and soul
I Gotta Feeling|Black Eyed Peas|Hip-hop, Pop
Crazy|Gnarls Barkley|R&B and soul
Fallin'|Alicia Keys|R&B and soul
A Thousand Miles|Vanessa Carlton|Pop
In the End|Linkin Park|Rock
How You Remind Me|Nickelback|Rock
Sugar, We're Goin Down|Fall Out Boy|Rock
Misery Business|Paramore|Rock
Can't Get You Out of My Head|Kylie Minogue|Pop, Dance and electronic
Feel Good Inc.|Gorillaz|Hip-hop, Rock
I Kissed a Girl|Katy Perry|Pop
Sex on Fire|Kings of Leon|Rock
You Belong with Me|Taylor Swift|Country, Pop
Hot N Cold|Katy Perry|Pop
Boulevard of Broken Dreams|Green Day|Rock
Irreplaceable|Beyoncé|R&B and soul, Pop
Halo|Beyoncé|R&B and soul, Pop
Single Ladies (Put a Ring on It)|Beyoncé|R&B and soul, Pop
Roses|OutKast|Hip-hop
Somebody Told Me|The Killers|Pop, Rock
When You Were Young|The Killers|Rock
Disturbia|Rihanna|Pop, R&B and soul
Don't Stop the Music|Rihanna|Pop, Dance and electronic
SOS|Rihanna|Pop, R&B and soul
Oops!...I Did It Again|Britney Spears|Pop
Gimme More|Britney Spears|Pop
Womanizer|Britney Spears|Pop
Behind These Hazel Eyes|Kelly Clarkson|Pop
Sk8er Boi|Avril Lavigne|Pop
I'm with You|Avril Lavigne|Pop
Girlfriend|Avril Lavigne|Pop
Just Dance|Lady Gaga|Pop, Dance and electronic
Paparazzi|Lady Gaga|Pop, Dance and electronic
Bad Romance|Lady Gaga|Pop, Dance and electronic
Yellow|Coldplay|Rock
Fix You|Coldplay|Rock
The Scientist|Coldplay|Rock
Back to Black|Amy Winehouse|Pop, R&B and soul
Valerie|Mark Ronson|Pop, R&B and soul
Whenever, Wherever|Shakira|Pop
She Wolf|Shakira|Pop
It's Gonna Be Me|*NSYNC|Pop
Cry Me a River|Justin Timberlake|Pop, R&B and soul
Rock Your Body|Justin Timberlake|Pop, R&B and soul
Where Is the Love?|Black Eyed Peas|Hip-hop, Pop
Boom Boom Pow|Black Eyed Peas|Hip-hop, Pop
If I Ain't Got You|Alicia Keys|R&B and soul
No One|Alicia Keys|R&B and soul
Numb|Linkin Park|Rock
What I've Done|Linkin Park|Rock
Photograph|Nickelback|Rock
Rockstar|Nickelback|Rock
Dance, Dance|Fall Out Boy|Rock
Thnks fr th Mmrs|Fall Out Boy|Rock
That's What You Get|Paramore|Rock
Clint Eastwood|Gorillaz|Hip-hop, Rock
Use Somebody|Kings of Leon|Rock
Love Story|Taylor Swift|Country, Pop
Teardrops on My Guitar|Taylor Swift|Country, Pop
American Idiot|Green Day|Rock
Get the Party Started|P!nk|Pop
So What|P!nk|Pop
Just Like a Pill|P!nk|Pop
Dirrty|Christina Aguilera|Pop
Beautiful|Christina Aguilera|Pop
Lady Marmalade|Christina Aguilera|Pop
Don't Cha|The Pussycat Dolls|Pop
Buttons|The Pussycat Dolls|Pop
Hollaback Girl|Gwen Stefani|Pop
Promiscuous|Nelly Furtado|Pop
I'm Like a Bird|Nelly Furtado|Pop
Unwritten|Natasha Bedingfield|Pop
Bad Day|Daniel Powter|Pop
You're Beautiful|James Blunt|Pop
How to Save a Life|The Fray|Rock
Chasing Cars|Snow Patrol|Rock
I'm Yours|Jason Mraz|Pop
Hey There Delilah|Plain White T's|Rock
Bleeding Love|Leona Lewis|Pop, R&B and soul
This Love|Maroon 5|Pop
She Will Be Loved|Maroon 5|Pop
Stacy's Mom|Fountains of Wayne|Rock
Party in the U.S.A.|Miley Cyrus|Pop
Apologize|OneRepublic|Pop
Home|Edward Sharpe & The Magnetic Zeros|Rock
Little Lion Man|Mumford & Sons|Rock
Dog Days Are Over|Florence + the Machine|Rock
TiK ToK|Kesha|Pop, Dance and electronic
Lose Yourself|Eminem|Hip-hop
In da Club|50 Cent|Hip-hop
Empire State of Mind|JAY-Z|Hip-hop
99 Problems|JAY-Z|Hip-hop
Ms. Jackson|OutKast|Hip-hop
Yeah!|USHER|R&B and soul
We Belong Together|Mariah Carey|R&B and soul
Hot in Herre|Nelly|Hip-hop
Get Ur Freak On|Missy Elliott|Hip-hop
Without Me|Eminem|Hip-hop
The Real Slim Shady|Eminem|Hip-hop
Stan|Eminem|Hip-hop
P.I.M.P.|50 Cent|Hip-hop
Candy Shop|50 Cent|Hip-hop
Drop It Like It's Hot|Snoop Dogg|Hip-hop
Run This Town|JAY-Z|Hip-hop
Gold Digger|Kanye West|Hip-hop
Stronger|Kanye West|Hip-hop
Heartless|Kanye West|Hip-hop
Burn|USHER|R&B and soul
U Got It Bad|USHER|R&B and soul
Survivor|Destiny's Child|R&B and soul
Ride wit Me|Nelly|Hip-hop
Dilemma|Nelly|Hip-hop
Work It|Missy Elliott|Hip-hop
Lose Control|Missy Elliott|Hip-hop
Party Up|DMX|Hip-hop
X Gon' Give It to Ya|DMX|Hip-hop
Get Low|Lil Jon|Hip-hop
Low|Flo Rida|Hip-hop
Lollipop|Lil Wayne|Hip-hop
A Milli|Lil Wayne|Hip-hop
Foolish|Ashanti|R&B and soul
Family Affair|Mary J. Blige|R&B and soul
Goodies|Ciara|R&B and soul
1, 2 Step|Ciara|R&B and soul
So Sick|Ne-Yo|R&B and soul
Take Me Out|Franz Ferdinand|Rock
Last Nite|The Strokes|Rock
The Middle|Jimmy Eat World|Rock
Welcome to the Black Parade|My Chemical Romance|Rock
The Pretender|Foo Fighters|Rock
Best of You|Foo Fighters|Rock
Island in the Sun|Weezer|Rock
I Miss You|blink-182|Rock
I Bet You Look Good on the Dancefloor|Arctic Monkeys|Rock
Reptilia|The Strokes|Rock
I'm Not Okay (I Promise)|My Chemical Romance|Rock
Teenagers|My Chemical Romance|Rock
Beautiful Day|U2|Rock
No One Knows|Queens of the Stone Age|Rock
Are You Gonna Be My Girl|Jet|Rock
Chop Suey!|System of a Down|Rock
Last Resort|Papa Roach|Rock
Bring Me to Life|Evanescence|Rock
Kryptonite|3 Doors Down|Rock
I Write Sins Not Tragedies|Panic! At the Disco|Rock
Before He Cheats|Carrie Underwood|Country
Chicken Fried|Zac Brown Band|Country
Need You Now|Lady A|Country
Landslide|The Chicks|Country
Jesus, Take the Wheel|Carrie Underwood|Country
Hurt|Johnny Cash|Country
Toes|Zac Brown Band|Country
Gunpowder & Lead|Miranda Lambert|Country
Not Ready to Make Nice|The Chicks|Country
Our Song|Taylor Swift|Country
It's Five O'Clock Somewhere|Alan Jackson|Country
Remember When|Alan Jackson|Country
Live Like You Were Dying|Tim McGraw|Country
Play Something Country|Brooks & Dunn|Country
Save a Horse (Ride a Cowboy)|Big & Rich|Country
I Hope You Dance|Lee Ann Womack|Country
Bless the Broken Road|Rascal Flatts|Country
Life Is a Highway|Rascal Flatts|Country
In Color|Jamey Johnson|Country
One More Time|Daft Punk|Dance and electronic
Harder, Better, Faster, Stronger|Daft Punk|Dance and electronic
When Love Takes Over|David Guetta|Dance and electronic
Ghosts 'n' Stuff|deadmau5|Dance and electronic
I Remember|deadmau5|Dance and electronic
Galvanize|The Chemical Brothers|Dance and electronic
Lady (Hear Me Tonight)|Modjo|Dance and electronic
Call on Me|Eric Prydz|Dance and electronic
Satisfaction|Benny Benassi|Dance and electronic
Heaven|DJ Sammy|Dance and electronic
Everytime We Touch|Cascada|Dance and electronic
Evacuate the Dancefloor|Cascada|Dance and electronic
Stereo Love|Edward Maya|Dance and electronic
Kids|MGMT|Dance and electronic
Electric Feel|MGMT|Dance and electronic
Strict Machine|Goldfrapp|Dance and electronic
Musicology|Prince|Funk and disco
The Way You Move|OutKast|Hip-hop, Funk and disco
Little L|Jamiroquai|Funk and disco, Dance and electronic
Get Right|Jennifer Lopez|Pop, Funk and disco
100 Days, 100 Nights|Sharon Jones & The Dap-Kings|R&B and soul, Funk and disco
Try Again|Aaliyah|R&B and soul
Rock the Boat|Aaliyah|R&B and soul
Ordinary People|John Legend|R&B and soul
We Are the People|Empire of the Sun|Dance and electronic, Pop
Walking on a Dream|Empire of the Sun|Dance and electronic, Pop
Murder on the Dancefloor|Sophie Ellis-Bextor|Pop, Dance and electronic, Funk and disco
Mud on the Tires|Brad Paisley|Country
Whiskey Lullaby|Brad Paisley|Country
How Do You Like Me Now?!|Toby Keith|Country
Redneck Woman|Gretchen Wilson|Country`,
  "2010s": `
Rolling in the Deep|Adele|Pop
Someone Like You|Adele|Pop
Uptown Funk|Mark Ronson|Pop, R&B and soul, Funk and disco
Shake It Off|Taylor Swift|Pop
Blank Space|Taylor Swift|Pop
Call Me Maybe|Carly Rae Jepsen|Pop
Royals|Lorde|Pop
Happy|Pharrell Williams|Pop, R&B and soul, Funk and disco
Shape of You|Ed Sheeran|Pop
Get Lucky|Daft Punk|Pop, R&B and soul, Funk and disco
Somebody That I Used to Know|Gotye|Pop
Locked Out of Heaven|Bruno Mars|Pop, R&B and soul
Party Rock Anthem|LMFAO|Pop, Dance and electronic
Firework|Katy Perry|Pop
Dancing On My Own|Robyn|Pop, Dance and electronic
Take Me to Church|Hozier|Rock
Radioactive|Imagine Dragons|Rock
Stressed Out|Twenty One Pilots|Rock
Chandelier|Sia|Pop
Teenage Dream|Katy Perry|Pop
Sorry|Justin Bieber|Pop
Can't Feel My Face|The Weeknd|Pop, R&B and soul
Stay with Me|Sam Smith|Pop
What Makes You Beautiful|One Direction|Pop
Ho Hey|The Lumineers|Rock
Pumped Up Kicks|Foster the People|Rock
bad guy|Billie Eilish|Pop
thank u, next|Ariana Grande|Pop
Problem|Ariana Grande|Pop
Wake Me Up|Avicii|Dance and electronic
Set Fire to the Rain|Adele|Pop
Hello|Adele|Pop
Style|Taylor Swift|Pop
I Knew You Were Trouble|Taylor Swift|Pop
We Are Never Ever Getting Back Together|Taylor Swift|Pop
Team|Lorde|Pop
Green Light|Lorde|Pop
Thinking Out Loud|Ed Sheeran|Pop
Perfect|Ed Sheeran|Pop
Castle on the Hill|Ed Sheeran|Pop
Just the Way You Are|Bruno Mars|Pop, R&B and soul
24K Magic|Bruno Mars|Pop, R&B and soul, Funk and disco
That's What I Like|Bruno Mars|Pop, R&B and soul
Grenade|Bruno Mars|Pop, R&B and soul
Roar|Katy Perry|Pop
California Gurls|Katy Perry|Pop
Dark Horse|Katy Perry|Pop
Demons|Imagine Dragons|Rock
Believer|Imagine Dragons|Rock
Thunder|Imagine Dragons|Rock
Ride|Twenty One Pilots|Rock
Heathens|Twenty One Pilots|Rock
Cheap Thrills|Sia|Pop
Love Yourself|Justin Bieber|Pop
Baby|Justin Bieber|Pop
What Do You Mean?|Justin Bieber|Pop
Starboy|The Weeknd|Pop, R&B and soul
The Hills|The Weeknd|Pop, R&B and soul
I'm Not the Only One|Sam Smith|Pop
Story of My Life|One Direction|Pop
Best Song Ever|One Direction|Pop
when the party's over|Billie Eilish|Pop
7 rings|Ariana Grande|Pop
Into You|Ariana Grande|Pop
Break Free|Ariana Grande|Pop
We Found Love|Rihanna|Pop, Dance and electronic
Diamonds|Rihanna|Pop, R&B and soul
Stay|Rihanna|Pop, R&B and soul
Wrecking Ball|Miley Cyrus|Pop
We Can't Stop|Miley Cyrus|Pop
Born This Way|Lady Gaga|Pop, Dance and electronic
Shallow|Lady Gaga|Pop, Dance and electronic
Moves Like Jagger|Maroon 5|Pop
Sugar|Maroon 5|Pop, Funk and disco
Counting Stars|OneRepublic|Pop
We Are Young|fun.|Rock
Some Nights|fun.|Rock
Little Talks|Of Monsters and Men|Rock
I Will Wait|Mumford & Sons|Rock
All of Me|John Legend|R&B and soul
All About That Bass|Meghan Trainor|Pop
Fancy|Iggy Azalea|Hip-hop
Havana|Camila Cabello|Pop
Señorita|Shawn Mendes|Pop
Stitches|Shawn Mendes|Pop
There's Nothing Holdin' Me Back|Shawn Mendes|Pop
New Rules|Dua Lipa|Pop, Dance and electronic
Someone You Loved|Lewis Capaldi|Pop
Shut Up and Dance|WALK THE MOON|Rock
Die Young|Kesha|Pop, Dance and electronic
Gangnam Style|PSY|Pop, Dance and electronic
Despacito|Luis Fonsi|Pop
Cake By the Ocean|DNCE|Pop, Funk and disco
Riptide|Vance Joy|Rock
Old Town Road|Lil Nas X|Country, Hip-hop
Truth Hurts|Lizzo|Pop, R&B and soul
Dance Monkey|Tones And I|Pop
HUMBLE.|Kendrick Lamar|Hip-hop
Hotline Bling|Drake|Hip-hop
God's Plan|Drake|Hip-hop
Super Bass|Nicki Minaj|Hip-hop
Bodak Yellow|Cardi B|Hip-hop
SICKO MODE|Travis Scott|Hip-hop
Love the Way You Lie|Eminem|Hip-hop
Swimming Pools (Drank)|Kendrick Lamar|Hip-hop
Alright|Kendrick Lamar|Hip-hop
One Dance|Drake|Hip-hop
Started From the Bottom|Drake|Hip-hop
In My Feelings|Drake|Hip-hop
Starships|Nicki Minaj|Hip-hop
I Like It|Cardi B|Hip-hop
goosebumps|Travis Scott|Hip-hop
Black and Yellow|Wiz Khalifa|Hip-hop
See You Again|Wiz Khalifa|Hip-hop
Thrift Shop|Macklemore|Hip-hop
Can't Hold Us|Macklemore|Hip-hop
rockstar|Post Malone|Hip-hop
Circles|Post Malone|Hip-hop
Sunflower|Post Malone|Hip-hop
Do I Wanna Know?|Arctic Monkeys|Rock
R U Mine?|Arctic Monkeys|Rock
Lonely Boy|The Black Keys|Rock
Tighten Up|The Black Keys|Rock
Wagon Wheel|Darius Rucker|Country
Tennessee Whiskey|Chris Stapleton|Country
Cruise|Florida Georgia Line|Country
The House That Built Me|Miranda Lambert|Country
Humble and Kind|Tim McGraw|Country
Follow Your Arrow|Kacey Musgraves|Country
Blown Away|Carrie Underwood|Country
Colder Weather|Zac Brown Band|Country
Broken Halos|Chris Stapleton|Country
Rainbow|Kacey Musgraves|Country
Whiskey Glasses|Morgan Wallen|Country
Beautiful Crazy|Luke Combs|Country
Hurricane|Luke Combs|Country
When It Rains It Pours|Luke Combs|Country
Red Solo Cup|Toby Keith|Country
Dirt Road Anthem|Jason Aldean|Country
Body Like a Back Road|Sam Hunt|Country
Die a Happy Man|Thomas Rhett|Country
Springsteen|Eric Church|Country
Drink in My Hand|Eric Church|Country
Levels|Avicii|Dance and electronic
Hey Brother|Avicii|Dance and electronic
Titanium|David Guetta|Dance and electronic
Summer|Calvin Harris|Dance and electronic
Feel So Close|Calvin Harris|Dance and electronic
This Is What You Came For|Calvin Harris|Dance and electronic
Don't You Worry Child|Swedish House Mafia|Dance and electronic
Clarity|Zedd|Dance and electronic
The Middle|Zedd|Dance and electronic
Closer|The Chainsmokers|Dance and electronic
Something Just Like This|The Chainsmokers|Dance and electronic
Lean On|Major Lazer|Dance and electronic
Animals|Martin Garrix|Dance and electronic
Scary Monsters and Nice Sprites|Skrillex|Dance and electronic
Where Are Ü Now|Jack Ü|Dance and electronic
We No Speak Americano|Yolanda Be Cool|Dance and electronic
Mr. Saxobeat|Alexandra Stan|Dance and electronic
Rather Be|Clean Bandit|Dance and electronic
Latch|Disclosure|Dance and electronic
Faded|Alan Walker|Dance and electronic
Happier|Marshmello|Dance and electronic
Midnight City|M83|Dance and electronic
Treasure|Bruno Mars|Funk and disco, Pop
Lose Yourself to Dance|Daft Punk|Funk and disco, Dance and electronic
Can't Stop the Feeling!|Justin Timberlake|Funk and disco, Pop
Redbone|Childish Gambino|Funk and disco, R&B and soul
Tightrope|Janelle Monáe|Funk and disco, R&B and soul
Make Me Feel|Janelle Monáe|Funk and disco, R&B and soul
Feels|Calvin Harris|Funk and disco, Dance and electronic
Slide|Calvin Harris|Funk and disco, Dance and electronic
Come Down|Anderson .Paak|Funk and disco, Hip-hop
Take Care|Drake|Hip-hop, R&B and soul
Thinkin Bout You|Frank Ocean|R&B and soul
Lost|Frank Ocean|R&B and soul
Location|Khalid|R&B and soul
Young Dumb & Broke|Khalid|R&B and soul, Pop
Best Part|Daniel Caesar|R&B and soul
Get You|Daniel Caesar|R&B and soul
Love on Top|Beyoncé|R&B and soul
Formation|Beyoncé|R&B and soul, Hip-hop
Drunk in Love|Beyoncé|R&B and soul
The Weekend|SZA|R&B and soul
Boo'd Up|Ella Mai|R&B and soul
Girl on Fire|Alicia Keys|R&B and soul, Pop
Coming Home|Leon Bridges|R&B and soul
River|Leon Bridges|R&B and soul
Somebody Else|The 1975|Rock
Chocolate|The 1975|Rock
Howlin' for You|The Black Keys|Rock
Gold on the Ceiling|The Black Keys|Rock
Ain't It Fun|Paramore|Rock
Still Into You|Paramore|Rock
Hard Times|Paramore|Rock, Funk and disco
Centuries|Fall Out Boy|Rock
My Songs Know What You Did in the Dark (Light Em Up)|Fall Out Boy|Rock
High Hopes|Panic! At the Disco|Rock, Pop
Victorious|Panic! At the Disco|Rock
The Less I Know the Better|Tame Impala|Rock
Feels Like We Only Go Backwards|Tame Impala|Rock
Elephant|Tame Impala|Rock
Sweater Weather|The Neighbourhood|Rock
Feel It Still|Portugal. The Man|Rock
Tongue Tied|GROUPLOVE|Rock
Madness|Muse|Rock
A Sky Full of Stars|Coldplay|Rock, Dance and electronic
Adventure of a Lifetime|Coldplay|Rock
Paradise|Coldplay|Rock
Something from Nothing|Foo Fighters|Rock
Walk|Foo Fighters|Rock
Rope|Foo Fighters|Rock
Highway Tune|Greta Van Fleet|Rock
Safari Song|Greta Van Fleet|Rock
Tessellate|alt-J|Rock
Breezeblocks|alt-J|Rock
My Body|Young the Giant|Rock
Out of My League|Fitz and The Tantrums|Rock
Trouble|Cage the Elephant|Rock
Cigarette Daydreams|Cage the Elephant|Rock
Shake Me Down|Cage the Elephant|Rock
Ready to Start|Arcade Fire|Rock
Mountain at My Gates|Foals|Rock
One Kiss|Calvin Harris|Dance and electronic
Feathered Indians|Tyler Childers|Country
Country Girl (Shake It for Me)|Luke Bryan|Country
Play It Again|Luke Bryan|Country
Meant to Be|Bebe Rexha|Country, Pop
Tequila|Dan + Shay|Country
Speechless|Dan + Shay|Country
Something in the Water|Carrie Underwood|Country
Honey Bee|Blake Shelton|Country
God's Country|Blake Shelton|Country
I Drive Your Truck|Lee Brice|Country
Girl Crush|Little Big Town|Country
Pontoon|Little Big Town|Country`,
  "2020s": `
Blinding Lights|The Weeknd|Pop, R&B and soul
Levitating|Dua Lipa|Pop, Dance and electronic, Funk and disco
Don't Start Now|Dua Lipa|Pop, Dance and electronic, Funk and disco
drivers license|Olivia Rodrigo|Pop
good 4 u|Olivia Rodrigo|Pop, Rock
As It Was|Harry Styles|Pop
Watermelon Sugar|Harry Styles|Pop
Anti-Hero|Taylor Swift|Pop
Cruel Summer|Taylor Swift|Pop
Flowers|Miley Cyrus|Pop
Heat Waves|Glass Animals|Rock
About Damn Time|Lizzo|Pop, R&B and soul, Funk and disco
Espresso|Sabrina Carpenter|Pop
Please Please Please|Sabrina Carpenter|Pop
Good Luck, Babe!|Chappell Roan|Pop
Pink Pony Club|Chappell Roan|Pop
BIRDS OF A FEATHER|Billie Eilish|Pop
Texas Hold 'Em|Beyoncé|Country
Bad Habits|Ed Sheeran|Pop
Easy On Me|Adele|Pop
Stick Season|Noah Kahan|Rock
Beautiful Things|Benson Boone|Pop
Lose Control|Teddy Swims|Pop, R&B and soul
Unholy|Sam Smith|Pop
Kill Bill|SZA|R&B and soul
Rain On Me|Lady Gaga|Pop, Dance and electronic
Butter|BTS|Pop
Industry Baby|Lil Nas X|Hip-hop
Greedy|Tate McRae|Pop
Die With A Smile|Lady Gaga|Pop, Dance and electronic
Save Your Tears|The Weeknd|Pop, R&B and soul
Take My Breath|The Weeknd|Pop, R&B and soul
Houdini|Dua Lipa|Pop, Dance and electronic
Physical|Dua Lipa|Pop, Dance and electronic
vampire|Olivia Rodrigo|Pop
deja vu|Olivia Rodrigo|Pop
bad idea right?|Olivia Rodrigo|Pop
traitor|Olivia Rodrigo|Pop
Late Night Talking|Harry Styles|Pop
Adore You|Harry Styles|Pop
Fortnight|Taylor Swift|Pop
cardigan|Taylor Swift|Pop
Karma|Taylor Swift|Pop
Lavender Haze|Taylor Swift|Pop
Midnight Sky|Miley Cyrus|Pop
Juno|Sabrina Carpenter|Pop
Taste|Sabrina Carpenter|Pop
Feather|Sabrina Carpenter|Pop
Manchild|Sabrina Carpenter|Pop
HOT TO GO!|Chappell Roan|Pop
Red Wine Supernova|Chappell Roan|Pop
The Giver|Chappell Roan|Country
Happier Than Ever|Billie Eilish|Pop
Therefore I Am|Billie Eilish|Pop
What Was I Made For?|Billie Eilish|Pop
LUNCH|Billie Eilish|Pop
CUFF IT|Beyoncé|R&B and soul, Funk and disco
BREAK MY SOUL|Beyoncé|R&B and soul, Dance and electronic
Shivers|Ed Sheeran|Pop
Oh My God|Adele|Pop
Northern Attitude|Noah Kahan|Rock
Dial Drunk|Noah Kahan|Rock
Snooze|SZA|R&B and soul
Good Days|SZA|R&B and soul
Abracadabra|Lady Gaga|Pop, Dance and electronic
Dynamite|BTS|Pop
MONTERO (Call Me By Your Name)|Lil Nas X|Hip-hop
THATS WHAT I WANT|Lil Nas X|Hip-hop
Leave the Door Open|Silk Sonic|Pop, R&B and soul, Funk and disco
APT.|ROSÉ|Pop
Say So|Doja Cat|Hip-hop, Pop, Funk and disco
Kiss Me More|Doja Cat|Hip-hop, Pop
Paint The Town Red|Doja Cat|Hip-hop, Pop
Woman|Doja Cat|Hip-hop, Pop
positions|Ariana Grande|Pop
we can't be friends (wait for your love)|Ariana Grande|Pop
yes, and?|Ariana Grande|Pop
Peaches|Justin Bieber|Pop
Ghost|Justin Bieber|Pop
STAY|The Kid LAROI|Pop
Too Sweet|Hozier|Rock
Beggin'|Måneskin|Rock
abcdefu|GAYLE|Pop
Escapism.|RAYE|Pop, Dance and electronic
Calm Down|Rema|R&B and soul, Pop
Messy|Lola Young|Pop
Ordinary|Alex Warren|Pop
Golden|HUNTR/X|Pop
Sailor Song|Gigi Perez|Pop
That's So True|Gracie Abrams|Pop
I'm Good (Blue)|David Guetta|Pop, Dance and electronic
Cold Heart (PNAU Remix)|Elton John|Pop, Dance and electronic
Mood|24kGoldn|Hip-hop
exes|Tate McRae|Pop
Sports car|Tate McRae|Pop
Not Like Us|Kendrick Lamar|Hip-hop
luther|Kendrick Lamar|Hip-hop
WAP|Cardi B|Hip-hop
Savage|Megan Thee Stallion|Hip-hop
Last Night|Morgan Wallen|Country
A Bar Song (Tipsy)|Shaboozey|Country
Fast Car|Luke Combs|Country
Starting Over|Chris Stapleton|Country
Wasted on You|Morgan Wallen|Country
Something in the Orange|Zach Bryan|Country
I Remember Everything|Zach Bryan|Country
I Had Some Help|Post Malone|Country
Austin|Dasha|Country
Padam Padam|Kylie Minogue|Dance and electronic
Smokin Out the Window|Silk Sonic|Funk and disco, R&B and soul
Skate|Silk Sonic|Funk and disco, R&B and soul
Fly As Me|Silk Sonic|Funk and disco
Dance The Night|Dua Lipa|Funk and disco, Pop, Dance and electronic
ALIEN SUPERSTAR|Beyoncé|R&B and soul, Dance and electronic
Water|Tyla|R&B and soul, Dance and electronic
On My Mama|Victoria Monét|R&B and soul
Heartbreak Anniversary|GIVĒON|R&B and soul
Pick Up Your Feelings|Jazmine Sullivan|R&B and soul
Essence|WizKid|R&B and soul
I Hate U|SZA|R&B and soul
Shirt|SZA|R&B and soul
Saturn|SZA|R&B and soul
Folded|Kehlani|R&B and soul
Enemy|Imagine Dragons|Rock
Bones|Imagine Dragons|Rock
Shy Away|Twenty One Pilots|Rock
Overcompensate|Twenty One Pilots|Rock
I WANNA BE YOUR SLAVE|Måneskin|Rock
ZITTI E BUONI|Måneskin|Rock
This Is Why|Paramore|Rock
Running Out of Time|Paramore|Rock
Waiting on a War|Foo Fighters|Rock
Rescued|Foo Fighters|Rock
Shame Shame|Foo Fighters|Rock
Lux Æterna|Metallica|Rock
72 Seasons|Metallica|Rock
The Emptiness Machine|Linkin Park|Rock
Heavy Is the Crown|Linkin Park|Rock
EDGING|blink-182|Rock
ONE MORE TIME|blink-182|Rock
Angry|The Rolling Stones|Rock
Now and Then|The Beatles|Rock
Love From The Other Side|Fall Out Boy|Rock
my ex's best friend|mgk|Rock, Pop
bloody valentine|mgk|Rock
Starburster|Fontaines D.C.|Rock
Chaise Longue|Wet Leg|Rock
Wet Dream|Wet Leg|Rock
Posing in Bondage|Japanese Breakfast|Rock
Beautiful People (Stay High)|The Black Keys|Rock
Wild Child|The Black Keys|Rock
Black Summer|Red Hot Chili Peppers|Rock
There'd Better Be a Mirrorball|Arctic Monkeys|Rock
Higher Power|Coldplay|Rock, Pop
My Universe|Coldplay|Rock, Pop
brutal|Olivia Rodrigo|Rock
First Class|Jack Harlow|Hip-hop
Lovin On Me|Jack Harlow|Hip-hop
Life Is Good|Future|Hip-hop
Like That|Future|Hip-hop
The Box|Roddy Ricch|Hip-hop
Rich Flex|Drake|Hip-hop
Way 2 Sexy|Drake|Hip-hop
Jimmy Cooks|Drake|Hip-hop
Laugh Now Cry Later|Drake|Hip-hop
FE!N|Travis Scott|Hip-hop
FRANCHISE|Travis Scott|Hip-hop
Super Freaky Girl|Nicki Minaj|Hip-hop
Houdini|Eminem|Hip-hop
Godzilla|Eminem|Hip-hop
squabble up|Kendrick Lamar|Hip-hop
tv off|Kendrick Lamar|Hip-hop
N95|Kendrick Lamar|Hip-hop
What It Is (Block Boy)|Doechii|Hip-hop
DENIAL IS A RIVER|Doechii|Hip-hop
Up|Cardi B|Hip-hop
ROCKSTAR|DaBaby|Hip-hop
For the Night|Pop Smoke|Hip-hop
What You Know Bout Love|Pop Smoke|Hip-hop
Whats Poppin|Jack Harlow|Hip-hop
Body|Megan Thee Stallion|Hip-hop
Mamushi|Megan Thee Stallion|Hip-hop
Just Wanna Rock|Lil Uzi Vert|Hip-hop, Dance and electronic
Prada|cassö|Dance and electronic
Miracle|Calvin Harris|Dance and electronic
Turn On the Lights again..|Fred again..|Dance and electronic
Delilah (pull me out of this)|Fred again..|Dance and electronic
Rumble|Skrillex|Dance and electronic
Roses (Imanbek Remix)|SAINt JHN|Dance and electronic
Head & Heart|Joel Corry|Dance and electronic
Where Are You Now|Lost Frequencies|Dance and electronic
The Business|Tiësto|Dance and electronic
Lay Low|Tiësto|Dance and electronic
10:35|Tiësto|Dance and electronic
Strangers|Kenya Grace|Dance and electronic
Baby Don't Hurt Me|David Guetta|Dance and electronic
Tell It to My Heart|MEDUZA|Dance and electronic
360|Charli xcx|Dance and electronic, Pop
Von dutch|Charli xcx|Dance and electronic, Pop
Apple|Charli xcx|Dance and electronic, Pop
Guess|Charli xcx|Dance and electronic, Pop
Training Season|Dua Lipa|Dance and electronic, Pop
Illusion|Dua Lipa|Dance and electronic, Pop
Stupid Love|Lady Gaga|Dance and electronic, Pop
Rush|Troye Sivan|Dance and electronic, Pop
Move Your Body|Öwnboss|Dance and electronic
Need a Favor|Jelly Roll|Country, Rock
Save Me|Jelly Roll|Country
Son of a Sinner|Jelly Roll|Country
Thinkin' Bout Me|Morgan Wallen|Country
You Proof|Morgan Wallen|Country
7 Summers|Morgan Wallen|Country
Heart Like a Truck|Lainey Wilson|Country
Watermelon Moonshine|Lainey Wilson|Country
Buy Dirt|Jordan Davis|Country
'Til You Can't|Cody Johnson|Country
Fancy Like|Walker Hayes|Country
The Good Ones|Gabby Barrett|Country
I Hope|Gabby Barrett|Country
Forever After All|Luke Combs|Country
The Kind of Love We Make|Luke Combs|Country
Ain't No Love in Oklahoma|Luke Combs|Country
Pink Skies|Zach Bryan|Country
Revival|Zach Bryan|Country
White Horse|Chris Stapleton|Country
Rich Men North of Richmond|Oliver Anthony Music|Country
Worst Way|Riley Green|Country
Good News|Shaboozey|Country
Pour Me a Drink|Post Malone|Country`,
};

const songs = Object.entries(lists).flatMap(([year, text]) => text.trim().split('\n').filter(line => line.trim()).map(line => {
  const [title, artist, genres = ''] = line.split('|').map(s => s.trim());
  return { title, artist, year, genres: genres.split(',').map(g => g.trim()).filter(Boolean) };
}));
module.exports = { songs, years: Object.keys(lists), genres: [...new Set(["Pop", "Rock", "Hip-hop", "R&B and soul", "Funk and disco", "Country", "Dance and electronic", ...songs.flatMap(s => s.genres)])] };
