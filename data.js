/* Every word the game says. id, who says it (P Pete, L Polly), the words. The voice files are made from this list. */
window.DATA={
say:{
 home:['P',"Welcome to our tiny lab! What shall we do?"],
 build:['L',"Tap the atoms to build me a molecule!"],
 heat:['P',"Slide it to cold. Slide it to hot. Watch us go!"],
 sort:['L',"Is it a solid, a liquid, or a gas?"],
 quiz:['P',"Pop the bubble with the right answer!"],
 fizz:['L',"Slide me left and right. Pick up my friends, and we'll make a big bubble!"],
 yes1:['P',"Yes! Splash!"],yes2:['L',"Brilliant!"],yes3:['P',"You're good at this!"],yes4:['L',"Spot on!"],
 no1:['L',"Not that one. Have another go."],no2:['P',"Ooh, nearly. Try again!"],
 card:['L',"You've got a new card!"],
 end:['P',"That was brilliant. Have a stretch, or play again!"],
 solid:['L',"Solid! Everybody holds on tight, and wobbles on the spot."],
 liquid:['P',"Liquid! We can slide past each other now."],
 gas:['L',"Gas! Off we zoom, all over the place."],
 hit:['L',"Ouch! We lost a few."],top:['L',"We made it! Pop!"]
},
/* molecule maker: order gets harder */
build:[['hydrogen',"The lightest molecule there is. Two tiny hydrogens, holding hands."],['water',"That's me! Two hydrogens and one oxygen. I'm in rain, rivers and you."],['oxygen',"You breathe this in all day long. About one fifth of the air is oxygen."],['co2',"That's me! I'm the bubbles in pop, and you breathe me out."],['nitrogen',"Most of the air is nitrogen. It's in every breath, but you never notice."],['methane',"Lots of cookers and boilers burn methane. Cows burp it too."],['ammonia',"This one is used to make plant food for farms. It has a very strong smell."],['ozone',"Three oxygens together. High in the sky, ozone helps block the Sun's harmful rays."],['hsulf',"The rotten egg smell! Lucky it's only a drawing."]],
buildBy:['L','P','P','L','P','P','L','L','P'],
/* hot or cold: melting and boiling points in degrees C */
heat:[
 {k:'water',n:'water',lo:-40,hi:140,m:0,b:100,start:20,goal:'solid',ask:"This is water. Can you turn it into ice?",win:"Ice! Water freezes at zero degrees."},
 {k:'water',n:'water',lo:-40,hi:140,m:0,b:100,start:-20,goal:'gas',ask:"Now turn the ice all the way into gas!",win:"Water boils at one hundred degrees. That's what a kettle does."},
 {k:'gold',n:'gold',lo:0,hi:1600,m:1064,start:20,goal:'liquid',ask:"This is solid gold. Can you make it runny?",win:"Runny gold! It melts at more than one thousand degrees."},
 {k:'mercury',n:'mercury',lo:-100,hi:200,m:-39,start:20,goal:'solid',ask:"Mercury is a metal, but it's runny already! Can you freeze it?",win:"Solid at last! Mercury is the only metal that's runny in an ordinary room. It's poisonous, so never touch it."},
 {k:'nitrogen',n:'nitrogen',lo:-230,hi:60,m:-210,b:-196,start:20,goal:'liquid',ask:"Most of the air is nitrogen gas. Can you make it a liquid? It needs to be very, very cold!",win:"Liquid air! Nitrogen turns runny at nearly minus two hundred degrees."},
 {k:'iron',n:'iron',lo:0,hi:2000,m:1538,start:20,goal:'liquid',ask:"Last one. Iron! It's tougher than gold. Can you melt it?",win:"You melted iron! That's hotter than any kitchen oven could ever go."}],
sort:[['🧊','an ice cube','s'],['🥛','milk','l'],['🎈','the air in a balloon','g'],['🧱','a brick','s'],['🍯','honey','l'],['🌊','the sea','l'],['🧀','cheese','s'],['💨','the wind','g'],['🥄','a spoon','s'],['🧃','juice','l'],['⚽','the air in a football','g'],['🍫','a cold bar of chocolate','s'],['🔑','a key','s'],['☕','a cup of tea','l'],['🚲','the air in a bike tyre','g'],['✏️','a pencil','s'],['🥤','the bubbles in pop','g'],['💧','a raindrop','l'],['🍪','a biscuit','s'],['🤿','the air a diver breathes','g']],
/* question, right answer, two wrong ones, why */
quiz:[
 ["What gas makes pop fizzy?","Carbon dioxide","Oxygen","Helium","The bubbles in pop are carbon dioxide."],
 ["What is Pete made of?","Water","Milk","Lava","Pete is a water molecule."],
 ["How many atoms are in one water molecule?","Three","One","Ten","Two hydrogens and one oxygen. That makes three."],
 ["Which drink stays fizzy the longest?","A cold one","A warm one","A hot one","Cold water can hold on to more gas."],
 ["What happens to a raisin in fizzy water?","It bobs up and down","It turns blue","It melts","Bubbles lift it up. Then they pop, and it sinks."],
 ["What is frozen water called?","Ice","Steam","Jelly","Water that has frozen solid is ice."],
 ["At what temperature does water freeze?","Zero degrees","Fifty degrees","One hundred degrees","Water freezes at zero degrees Celsius."],
 ["At what temperature does water boil?","One hundred degrees","Ten degrees","Zero degrees","Water boils at one hundred degrees Celsius."],
 ["What is most of the air made of?","Nitrogen","Oxygen","Water","About seventy eight parts in every hundred are nitrogen."],
 ["Which gas do our bodies need to breathe in?","Oxygen","Helium","Carbon dioxide","We breathe in oxygen and breathe out carbon dioxide."],
 ["Which one is a liquid?","Milk","A brick","The wind","Milk pours and takes the shape of the glass."],
 ["Which one keeps its own shape?","A solid","A liquid","A gas","Solids keep their shape unless you push or cut them."],
 ["What does a gas do in a room?","Spreads out everywhere","Sits in a pile","Sticks to the floor","Gas spreads out to fill all the space it can."],
 ["What is it called when ice turns to water?","Melting","Freezing","Boiling","Ice melts when it warms up."],
 ["What is it called when water turns to ice?","Freezing","Melting","Burning","Water freezes when it gets cold enough."],
 ["A puddle dries up in the sun. Where does the water go?","Into the air","To the Moon","Into the clouds' pockets","It turns into gas and floats off. That's evaporating."],
 ["What do you call tiny water drops on a cold window?","Condensation","Perspiration","Lemonade","Water gas in the air cools down and turns back into drops."],
 ["Sugar stirred into tea seems to vanish. What has it done?","Dissolved","Exploded","Gone home","It's still there, mixed in so well you can't see it."],
 ["What holds a molecule together?","Bonds","Glue","String","Atoms are joined by bonds."],
 ["What is a molecule made of?","Atoms","Ants","Apples","A molecule is a few atoms joined together."],
 ["Which is the lightest atom of all?","Hydrogen","Gold","Iron","Hydrogen is the lightest atom there is."],
 ["Which metal is runny in an ordinary room?","Mercury","Gold","Iron","Mercury melts far below freezing. It's poisonous, so never touch it."],
 ["Ice floats on water. Why?","It's lighter for its size","It's scared of fish","It's full of holes","Water spreads out as it freezes, so ice is lighter for its size."],
 ["What do plants take in from the air to make food?","Carbon dioxide","Gold","Crisps","Plants use carbon dioxide, water and sunlight."],
 ["What do plants give out when they make food?","Oxygen","Sugar cubes","Smoke","Plants give out oxygen. Thank you, plants!"],
 ["What keeps the gas in a bottle of pop?","The lid","The label","The colour","The lid keeps the gas squashed in."],
 ["What is the push of a squashed gas called?","Pressure","Pleasure","Treasure","Squashed gas pushes back. That's pressure."],
 ["Which melts first in a warm hand?","Chocolate","A coin","A stone","Chocolate melts at about the heat of your hand."]
],
facts:{}};
window.LINKS={sheets:[['Four colouring and drawing sheets','print/sheets.pdf']]};
