(() => {
  const KEY = "xhunter007_games_v1";
  const $ = (id) => document.getElementById(id);
  const dialog = $("adminDialog");
  const starterGames = [
    ...[
      ["Grand Theft Auto V","Open World"],["Red Dead Redemption 2","Adventure"],["God of War","Action"],
      ["Marvel's Spider-Man","Action"],["The Last of Us Part II","Adventure"],["Uncharted 4: A Thief's End","Adventure"],
      ["Ghost of Tsushima","Action"],["Horizon Zero Dawn","Adventure"],["Mortal Kombat 11","Action"],["EA SPORTS FC 26","Sports"]
    ].map((x,i)=>({id:"ps4-"+i,name:x[0],platform:"PS4",genre:x[1],image:"",link:"",description:""})),
    ...[
      ["Marvel's Spider-Man 2","Action"],["God of War Ragnarök","Action"],["Horizon Forbidden West","Adventure"],
      ["Ghost of Yōtei","Action"],["Astro Bot","Adventure"],["Gran Turismo 7","Racing"],
      ["EA SPORTS FC 26","Sports"],["NBA 2K26","Sports"],["Call of Duty: Black Ops 7","Action"],["Hogwarts Legacy","Adventure"]
    ].map((x,i)=>({id:"ps5-"+i,name:x[0],platform:"PS5",genre:x[1],image:"",link:"",description:""}))
  ];
  const coverIds = {"Grand Theft Auto V":271590,"Red Dead Redemption 2":1174180,"God of War":1593500,"Marvel's Spider-Man":1817070,"The Last of Us Part II":2531310,"Uncharted 4: A Thief's End":1659420,"Ghost of Tsushima":2215430,"Horizon Zero Dawn":1151640,"Mortal Kombat 11":976310,"EA SPORTS FC 26":3405690,"Marvel's Spider-Man 2":2651280,"God of War Ragnarök":2322010,"Horizon Forbidden West":2420110,"Astro Bot":0,"Gran Turismo 7":0,"NBA 2K26":3472040,"Call of Duty: Black Ops 7":1938090,"Hogwarts Legacy":990080};
  const coverOverrides = {
    "Rise of the Ronin|PS5":"https://image.smythstoys.com/original/800/desktop/234095.jpg",
    "F1 25|PS5":"https://gameline.ph/cdn/shop/files/w_be5c7770-2cbf-4803-8295-90ac21cd0deb_700x700.png?v=1773644010",
    "Bloodborne":"https://i.pinimg.com/originals/a2/8b/eb/a28bebcfc2a04d792bc4fc607f41206c.jpg",
    "inFAMOUS Second Son":"https://now.estarland.com/images/products/85/43085/126979.jpg",
    "Ratchet & Clank":"https://i.ebayimg.com/images/g/tI8AAOSwF0VcOI~t/s-l1600.png",
    "Until Dawn":"https://i5.walmartimages.com/seo/Until-Dawn-Sony-PlayStation-4-711719039433_86e1301e-50ed-4e4a-8c58-140510da5158_1.137cbf1c09a3e8d6038a59360d37bf2f.jpeg",
    "Demon's Souls":"https://live.staticflickr.com/65535/50565184861_71c81f29e9_c.jpg",
    "Alan Wake 2":"https://pixelgames.io/cdn/shop/files/1_672f2f65-c2c0-4801-acc0-e422a2d9ae56.webp?v=1738179762&width=1946",
"Astro Bot":"https://images.launchbox-app.com/r2_ac676906-f8de-483c-946d-78eedb3c7999.jpg","Gran Turismo 7":"https://images.launchbox-app.com/4211ae53-61d4-4377-808f-e92d878ca5ed.jpg","Ghost of Yōtei":"https://images.launchbox-app.com/0eca21b8-50a9-4918-81d9-f8003e27df20.png","EA SPORTS FC 26|PS4":"https://store974.com/cdn/shop/files/fcps41.png?crop=center&height=1100&v=1758783957&width=1100","EA SPORTS FC 26|PS5":"https://videogamesplus.ca/cdn/shop/files/FC26ps53DPFTfront_us_ca_RGB_1024x1024.jpg?v=1752690592","NBA 2K26|PS5":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7da74f3b-bdfa-4372-af9c-322aa3ece311.png"};
  const coverUrl = id => id ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900.jpg` : "";
  Object.assign(coverIds,{
    "Sekiro: Shadows Die Twice":814380,"Dark Souls III":374320,"Elden Ring":1245620,"Persona 5 Royal":1687950,
    "Final Fantasy VII Remake Intergrade":1462040,"Resident Evil 2":883710,"Resident Evil 4":2050650,"Devil May Cry 5":601150,
    "NieR:Automata":524220,"Death Stranding":1190460,"Days Gone":1259420,"Detroit: Become Human":1222140,
    "The Witcher 3: Wild Hunt":292030,"Cyberpunk 2077":1091500,"DOOM Eternal":782330,"Far Cry 5":552520,
    "Assassin's Creed Odyssey":812140,"Watch Dogs 2":447040,"Shadow of the Tomb Raider":750920,"Rise of the Tomb Raider":391220,
    "Middle-earth: Shadow of War":356190,"Monster Hunter: World":582010,"Street Fighter V":310950,"TEKKEN 7":389730,
    "Crash Bandicoot N. Sane Trilogy":731490,"Spyro Reignited Trilogy":996580,"Cuphead":268910,"Hollow Knight":367520,
    "Celeste":504230,"Control":870780,"Mafia: Definitive Edition":1030840,"Lies of P":1627720,"Outlast 2":414700,
    "A Plague Tale: Innocence":752590,"Battlefield 1":1238840,"Resident Evil 7: Biohazard":418370,
    "Returnal":1649240,"Ratchet & Clank: Rift Apart":1895880,"FINAL FANTASY XVI":2515020,"FINAL FANTASY VII REBIRTH":2909400,
    "Stellar Blade":3489700,"Black Myth: Wukong":2358720,"Silent Hill 2":2124490,"Resident Evil Village":1196590,
    "Dead Space":1693980,"The Last of Us Part I":1888930,"UNCHARTED: Legacy of Thieves Collection":1659420,
    "Death Stranding Director's Cut":1850570,"HELLDIVERS 2":553850,"Dragon's Dogma 2":2054970,"Rise of the Ronin":2346430,
    "Wo Long: Fallen Dynasty":1448440,"Lords of the Fallen":1501750,"ARMORED CORE VI FIRES OF RUBICON":1888160,
    "TEKKEN 8":1778820,"Street Fighter 6":1364780,"Mortal Kombat 1":1971870,"Suicide Squad: Kill the Justice League":315210,
    "Prince of Persia: The Lost Crown":2751000,"Sonic X Shadow Generations":2513280,"Metaphor: ReFantazio":2679460,
    "Persona 3 Reload":2161700,"Like a Dragon: Infinite Wealth":2072450,"Baldur's Gate 3":1086940,"Diablo IV":2344520,
    "Assassin's Creed Shadows":3159330,"Indiana Jones and the Great Circle":2677660,"DOOM: The Dark Ages":3017860,
    "The Crew Motorfest":2698940,"F1 25":3059520,"Remnant II":1282100,"Granblue Fantasy: Relink":881020,
    "Avatar: Frontiers of Pandora":2840770,"Warhammer 40,000: Space Marine 2":2183900
  });
  Object.assign(coverIds,{
    "It Takes Two":1426210,"A Way Out":1222700,"Unravel Two":1225570,"Sackboy: A Big Adventure":1599660,
    "LittleBigPlanet 3":307230,"Rayman Legends":242550,"Overcooked!":448510,"Overcooked! 2":728880,
    "Moving Out":996770,"Moving Out 2":1641700,"Trine 4: The Nightmare Prince":690640,"Trine 5: A Clockwork Conspiracy":1436700,
    "Stardew Valley":413150,"Don't Starve Together":322330,"Terraria":105600,"Divinity: Original Sin 2":435150,
    "Borderlands 3":397540,"Resident Evil 5":21690,"Resident Evil 6":221040,"Resident Evil: Revelations 2":287290,
    "Streets of Rage 4":985890,"Teenage Mutant Ninja Turtles: Shredder's Revenge":1361510,"Castle Crashers Remastered":204360,
    "Broforce":274190,"Magicka 2":238370,"Guacamelee! 2":534550,"Cat Quest II":914710,"Children of Morta":330020,
    "Outward: Definitive Edition":794260,"The Ascent":979690,"Unrailed!":1016920,"Human: Fall Flat":477160,
    "Keep Talking and Nobody Explodes":341800,"Spelunky 2":418530,"Enter the Gungeon":311690,
    "Lovers in a Dangerous Spacetime":252110,"Guns, Gore & Cannoli 2":525510,
    "Guacamelee! Super Turbo Championship Edition":275390,"Minecraft Dungeons":1672970,
    "Split Fiction":2001120,"Tiny Tina's Wonderlands":1286680,"Cult of the Lamb":1313140,
    "Vampire Survivors":1794680,"Nobody Saves the World":1432050,"PlateUp!":1599600,
    "Ship of Fools":1803900,"Ember Knights":1135230,"The Binding of Isaac: Rebirth":250900,"A Hat in Time":253230,"Farm Together":673950,"Brotato":1942280,"Goat Simulator 3":850190
  });
  // Additional Steam artwork IDs for titles that previously fell back to the XH007 placeholder.
  Object.assign(coverIds,{
    "Minecraft Dungeons":1672970,"Warframe":230410,"Destiny 2":1085660,
    "No Man's Sky":275850,"ARK: Survival Evolved":346110,"Conan Exiles":440900,
    "Path of Exile":238960,"The Elder Scrolls Online":306130,"Risk of Rain 2":632360,
    "Dead Island 2":934700,"Fallout 76":1151340,"Genshin Impact":0,
    "World War Z":699130,"World War Z: Aftermath":699130,"Back 4 Blood":924970,
    "Aliens: Fireteam Elite":1549970,"Payday 2: Crimewave Edition":218620,"Payday 3":1272080,
    "Sniper Elite 4":312660,"Sniper Elite 5":1029690,"Generation Zero":704270,
    "Dying Light":239140,"Dying Light 2 Stay Human":534380,"Outriders":680420,
    "Deep Rock Galactic":548430,"The First Descendant":2074920,"V Rising":1604030,
    "Abiotic Factor":427410,"Monster Hunter Wilds":2246340,"Elden Ring Nightreign":2622380,
    "Final Fantasy XIV":39210,"The Division 2":2221490,"Tom Clancy's The Division 2":2221490,
    "Ghost Recon Wildlands":460930,"Ghost Recon Breakpoint":2231380,"Far Cry 6":2369390,
    "Far Cry 5":552520,"The Forest":242760,"Dauntless":331370,
    "Remnant: From the Ashes":617290,"The Witcher 3: Wild Hunt":292030,
    "Borderlands: The Handsome Collection":397540,"Diablo III: Eternal Collection":0,
    "Minecraft":0,"LEGO Marvel Super Heroes 2":0,"LEGO Star Wars: The Skywalker Saga":920210,
    "LEGO DC Super-Villains":829110,"LEGO Jurassic World":352400,
    "Scott Pilgrim vs. The World: The Game":2215260,"Rayman Origins":207490,
    "Cat Quest III":2305840,"Cat Quest II":914710,"Wobbly Life":1211020,
    "Overcooked! All You Can Eat":1243830,"PlateUp!":1599600,"Ship of Fools":1803900,
    "Goat Simulator 3":850190,"Split Fiction":2001120,"Tiny Tina's Wonderlands":1286680
  });
  const expansionGames = [
    ...[
      ["Bloodborne","Action"],["Sekiro: Shadows Die Twice","Action"],["Dark Souls III","Action"],["Elden Ring","Action"],
      ["Persona 5 Royal","Adventure"],["Final Fantasy VII Remake Intergrade","Adventure"],["Resident Evil 2","Action"],
      ["Resident Evil 4","Action"],["Devil May Cry 5","Action"],["NieR:Automata","Action"],["Death Stranding","Adventure"],
      ["Days Gone","Action"],["inFAMOUS Second Son","Action"],["Ratchet & Clank","Adventure"],["Detroit: Become Human","Adventure"],
      ["Until Dawn","Adventure"],["The Witcher 3: Wild Hunt","Adventure"],["Cyberpunk 2077","Open World"],["DOOM Eternal","Action"],
      ["Far Cry 5","Open World"],["Assassin's Creed Odyssey","Adventure"],["Watch Dogs 2","Open World"],
      ["Shadow of the Tomb Raider","Adventure"],["Rise of the Tomb Raider","Adventure"],["Middle-earth: Shadow of War","Action"],
      ["Monster Hunter: World","Action"],["Street Fighter V","Action"],["TEKKEN 7","Action"],["Crash Bandicoot N. Sane Trilogy","Adventure"],
      ["Spyro Reignited Trilogy","Adventure"],["Cuphead","Action"],["Hollow Knight","Adventure"],["Celeste","Adventure"],
      ["Control","Action"],["Mafia: Definitive Edition","Open World"],["Lies of P","Action"],["Outlast 2","Action"],
      ["A Plague Tale: Innocence","Adventure"],["Battlefield 1","Action"],["Resident Evil 7: Biohazard","Action"]
    ].map((x,i)=>({id:"ps4-extra-"+i,name:x[0],platform:"PS4",genre:x[1],image:"",link:"",description:""})),
    ...[
      ["Demon's Souls","Action"],["Returnal","Action"],["Ratchet & Clank: Rift Apart","Adventure"],["FINAL FANTASY XVI","Adventure"],
      ["FINAL FANTASY VII REBIRTH","Adventure"],["Stellar Blade","Action"],["Black Myth: Wukong","Action"],["Silent Hill 2","Action"],
      ["Alan Wake 2","Adventure"],["Resident Evil Village","Action"],["Dead Space","Action"],["The Last of Us Part I","Adventure"],
      ["UNCHARTED: Legacy of Thieves Collection","Adventure"],["Death Stranding Director's Cut","Adventure"],["HELLDIVERS 2","Action"],
      ["Dragon's Dogma 2","Adventure"],["Rise of the Ronin","Action"],["Wo Long: Fallen Dynasty","Action"],["Lords of the Fallen","Action"],
      ["ARMORED CORE VI FIRES OF RUBICON","Action"],["TEKKEN 8","Action"],["Street Fighter 6","Action"],["Mortal Kombat 1","Action"],
      ["Suicide Squad: Kill the Justice League","Action"],["Prince of Persia: The Lost Crown","Adventure"],
      ["Sonic X Shadow Generations","Adventure"],["Metaphor: ReFantazio","Adventure"],["Persona 3 Reload","Adventure"],
      ["Like a Dragon: Infinite Wealth","Adventure"],["Baldur's Gate 3","Adventure"],["Diablo IV","Action"],
      ["Assassin's Creed Shadows","Adventure"],["Indiana Jones and the Great Circle","Adventure"],["DOOM: The Dark Ages","Action"],
      ["The Crew Motorfest","Racing"],["F1 25","Racing"],["Remnant II","Action"],["Granblue Fantasy: Relink","Adventure"],
      ["Avatar: Frontiers of Pandora","Adventure"],["Warhammer 40,000: Space Marine 2","Action"]
    ].map((x,i)=>({id:"ps5-extra-"+i,name:x[0],platform:"PS5",genre:x[1],image:"",link:"",description:""}))
  ];

  const coopGames = [
    ...[
      ["It Takes Two","Adventure",2,"Split Screen"],["A Way Out","Adventure",2,"Split Screen"],["Unravel Two","Adventure",2,"Same Screen"],
      ["Sackboy: A Big Adventure","Adventure",4,"Same Screen"],["LittleBigPlanet 3","Adventure",4,"Same Screen"],["Rayman Legends","Adventure",4,"Same Screen"],
      ["Overcooked!","Puzzle",4,"Same Screen"],["Overcooked! 2","Puzzle",4,"Same Screen"],["Moving Out","Puzzle",4,"Same Screen"],
      ["Lovers in a Dangerous Spacetime","Action",4,"Same Screen"],["Trine 4: The Nightmare Prince","Adventure",4,"Same Screen"],
      ["Trine 5: A Clockwork Conspiracy","Adventure",4,"Same Screen"],["Minecraft","Adventure",4,"Split Screen"],
      ["Stardew Valley","RPG",4,"Same Screen"],["Don't Starve Together","Survival",2,"Same Screen"],["Terraria","Adventure",2,"Split Screen"],
      ["Divinity: Original Sin 2","RPG",2,"Same Screen"],["Diablo III: Eternal Collection","RPG",4,"Same Screen"],
      ["Borderlands: The Handsome Collection","Shooter",4,"Split Screen"],["Borderlands 3","Shooter",2,"Split Screen"],
      ["Resident Evil 5","Horror",2,"Split Screen"],["Resident Evil 6","Horror",2,"Split Screen"],
      ["Resident Evil: Revelations 2","Horror",2,"Split Screen"],["Cuphead","Action",2,"Same Screen"],
      ["Streets of Rage 4","Action",4,"Same Screen"],["Teenage Mutant Ninja Turtles: Shredder's Revenge","Action",6,"Same Screen"],
      ["Castle Crashers Remastered","Action",4,"Same Screen"],["Broforce","Action",4,"Same Screen"],
      ["HELLDIVERS","Shooter",4,"Same Screen"],["Magicka 2","Action",4,"Same Screen"],
      ["Guacamelee! 2","Action",2,"Same Screen"],["Cat Quest II","RPG",2,"Same Screen"],
      ["Children of Morta","RPG",2,"Same Screen"],["Outward: Definitive Edition","RPG",2,"Split Screen"],
      ["The Ascent","Shooter",4,"Same Screen"],["Unrailed!","Puzzle",4,"Same Screen"],
      ["Human: Fall Flat","Puzzle",2,"Same Screen"],["Keep Talking and Nobody Explodes","Puzzle",2,"Pass-and-Play"],
      ["Spelunky 2","Adventure",4,"Same Screen"],["Enter the Gungeon","Action",2,"Same Screen"],
      ["Guns, Gore & Cannoli 2","Action",4,"Same Screen"],
      ["LEGO Marvel Super Heroes 2","Adventure",2,"Same Screen"],["LEGO Star Wars: The Skywalker Saga","Adventure",2,"Same Screen"],
      ["LEGO DC Super-Villains","Adventure",2,"Same Screen"],["LEGO Jurassic World","Adventure",2,"Same Screen"],
      ["Minecraft Dungeons","Action",4,"Same Screen"],["Rayman Origins","Adventure",4,"Same Screen"],
      ["Guacamelee! Super Turbo Championship Edition","Action",2,"Same Screen"],["Scott Pilgrim vs. The World: The Game","Action",4,"Same Screen"],
      ["Wobbly Life","Adventure",4,"Same Screen"],["The Binding of Isaac: Rebirth","Action",4,"Same Screen"],
      ["A Hat in Time","Adventure",2,"Same Screen"],["Farm Together","Adventure",2,"Split Screen"],["Brotato","Action",4,"Same Screen"]
    ].map((x,i)=>({id:"coop-ps4-"+i,name:x[0],platform:"PS4",genre:x[1],coop:true,image:"",link:"",description:"Local co-op: up to "+x[2]+" players · "+x[3]+"."})),
    ...[
      ["Split Fiction","Adventure",2,"Split Screen"],["It Takes Two","Adventure",2,"Split Screen"],
      ["Sackboy: A Big Adventure","Adventure",4,"Same Screen"],["Overcooked! All You Can Eat","Puzzle",4,"Same Screen"],
      ["Moving Out 2","Puzzle",4,"Same Screen"],["Baldur's Gate 3","RPG",2,"Split Screen"],
      ["Diablo IV","RPG",2,"Same Screen"],["Borderlands 3","Shooter",4,"Split Screen"],
      ["Tiny Tina's Wonderlands","Shooter",4,"Split Screen"],["The Ascent","Shooter",4,"Same Screen"],
      ["Trine 5: A Clockwork Conspiracy","Adventure",4,"Same Screen"],["Teenage Mutant Ninja Turtles: Shredder's Revenge","Action",6,"Same Screen"],
      ["Minecraft","Adventure",4,"Split Screen"],["Cult of the Lamb","Action",2,"Same Screen"],
      ["Cat Quest III","RPG",2,"Same Screen"],["LEGO Horizon Adventures","Adventure",2,"Same Screen"],
      ["LEGO Star Wars: The Skywalker Saga","Adventure",2,"Same Screen"],["Vampire Survivors","Action",4,"Same Screen"],
      ["Nobody Saves the World","Action",2,"Same Screen"],["PlateUp!","Puzzle",4,"Same Screen"],
      ["Ship of Fools","Action",2,"Same Screen"],["Ember Knights","Action",4,"Same Screen"],["Goat Simulator 3","Adventure",2,"Split Screen"],["Brotato","Action",4,"Same Screen"],
      ["Human: Fall Flat","Puzzle",2,"Same Screen"]
    ].map((x,i)=>({id:"coop-ps5-"+i,name:x[0],platform:"PS5",genre:x[1],coop:true,image:"",link:"",description:"Local co-op: up to "+x[2]+" players · "+x[3]+"."}))
  ];


  const onlineCoopGames = [
    ...[
      ["Warframe","Shooter",4],["Destiny 2","Shooter",3],["Tom Clancy's The Division 2","Shooter",4],
      ["Tom Clancy's The Division","Shooter",4],["Ghost Recon Wildlands","Shooter",4],["Ghost Recon Breakpoint","Shooter",4],
      ["Far Cry 5","Action",2],["Far Cry 6","Action",2],["Dying Light","Horror",4],["Dying Light 2 Stay Human","Horror",4],
      ["Monster Hunter: World","RPG",4],["Dauntless","Action",4],["Outriders","Shooter",3],["Remnant: From the Ashes","Shooter",3],
      ["World War Z","Shooter",4],["Back 4 Blood","Shooter",4],["Aliens: Fireteam Elite","Shooter",3],["Payday 2: Crimewave Edition","Shooter",4],
      ["Sniper Elite 4","Shooter",2],["Sniper Elite 5","Shooter",4],["No Man's Sky","Adventure",4],["ARK: Survival Evolved","Survival",4],
      ["Conan Exiles","Survival",4],["Path of Exile","RPG",6],["The Elder Scrolls Online","RPG",4],
      ["The Forest","Horror",4],["Generation Zero","Shooter",4],["Risk of Rain 2","Action",4],["Dead Island 2","Action",3],
      ["Payday 3","Shooter",4],["Elden Ring","RPG",3],["Fallout 76","RPG",4],
      ["Genshin Impact","RPG",4],["Call of Duty: Modern Warfare III","Shooter",4]
    ].map((x,i)=>({id:"online-coop-ps4-"+i,name:x[0],platform:"PS4",genre:x[1],coop:true,onlineCoop:true,image:"",link:"",description:"Online co-op · up to "+x[2]+" players · each player needs their own console and internet. Check game mode and PS Plus requirements."})),
    ...[
      ["Helldivers 2","Shooter",4],["Returnal","Shooter",2],["Remnant II","Shooter",3],["Deep Rock Galactic","Shooter",4],
      ["Monster Hunter Wilds","RPG",4],["Elden Ring Nightreign","Action",3],["Elden Ring","RPG",3],
      ["Baldur's Gate 3","RPG",4],["Diablo IV","RPG",4],["Final Fantasy XIV","RPG",8],
      ["No Man's Sky","Adventure",4],["Warframe","Shooter",4],["Destiny 2","Shooter",3],
      ["The First Descendant","Shooter",4],["The Division 2","Shooter",4],["Outriders","Shooter",3],
      ["Remnant: From the Ashes","Shooter",3],["World War Z: Aftermath","Shooter",4],["Back 4 Blood","Shooter",4],
      ["Aliens: Fireteam Elite","Shooter",3],["Payday 3","Shooter",4],["Sniper Elite 5","Shooter",4],
      ["Ghost Recon Breakpoint","Shooter",4],["Far Cry 6","Action",2],["Dying Light 2 Stay Human","Horror",4],
      ["Dead Island 2","Action",3],["Fallout 76","RPG",4],["The Elder Scrolls Online","RPG",4],
      ["Genshin Impact","RPG",4],["Gran Turismo 7","Racing",2],["The Forest","Horror",4],
      ["Risk of Rain 2","Action",4],["V Rising","Survival",4],["Abiotic Factor","Survival",6]
    ].map((x,i)=>({id:"online-coop-ps5-"+i,name:x[0],platform:"PS5",genre:x[1],coop:true,onlineCoop:true,image:"",link:"",description:"Online co-op · up to "+x[2]+" players · each player needs their own console and internet. Check game mode and PS Plus requirements."}))
  ];

  const initialCatalog=[...starterGames,...expansionGames,...coopGames,...onlineCoopGames];
  const coverFor = (name,platform) => coverOverrides[`${name}|${platform}`] || coverOverrides[name] || coverUrl(coverIds[name]) || "";
  // Assign cover URLs before building the initial catalog; otherwise every game is filtered out.
  expansionGames.forEach(x=>{x.image=coverFor(x.name,x.platform);});
  starterGames.forEach(x=>{x.image=coverFor(x.name,x.platform);});
  coopGames.forEach(x=>{x.image=coverFor(x.name,x.platform);});
  onlineCoopGames.forEach(x=>{x.image=coverFor(x.name,x.platform);});
  // Only keep games with an available cover URL; preserve user-supplied custom covers.
  const catalogWithCovers=initialCatalog.filter(x=>!!x.image);
  let games = loadGames();
  function loadGames(){
    try {
      const raw=localStorage.getItem(KEY);
      if(raw===null){localStorage.setItem(KEY,JSON.stringify(catalogWithCovers));return catalogWithCovers;}
      const data=JSON.parse(raw);
      if(!Array.isArray(data)||data.length===0){localStorage.setItem(KEY,JSON.stringify(catalogWithCovers));return catalogWithCovers;}
      const merged=[...data];
      const knownNames=new Map(merged.map(x=>[String(x.name||"").toLowerCase()+"|"+x.platform,x]));
      [...expansionGames,...coopGames,...onlineCoopGames].forEach(x=>{
        const key=String(x.name||"").toLowerCase()+"|"+x.platform;
        const existing=knownNames.get(key);
        if(existing){if(x.coop){existing.coop=true;if(x.onlineCoop){existing.onlineCoop=true;existing.description=(existing.description||"")+" · Online co-op also supported.";}}}
        else {const copy={...x};merged.push(copy);knownNames.set(key,copy);}
      });
      const cleaned=merged.map(x=>({...x,image:(!x.image||/^https:\/\/shared\.fastly\.steamstatic\.com\/store_item_assets\/steam\/apps\/|^https:\/\/gmedia\.playstation\.com\/is\/image\/SIEPDC\//.test(x.image))?(coverFor(x.name,x.platform)||x.image):x.image})).filter(x=>!!x.image);
      localStorage.setItem(KEY,JSON.stringify(cleaned));
      return cleaned;
    } catch {localStorage.setItem(KEY,JSON.stringify(initialCatalog));return initialCatalog;}
  }
  function save(){ localStorage.setItem(KEY,JSON.stringify(games)); render(); }
  function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
  const CATEGORIES = ["Action","Adventure","Horror","RPG","Shooter","Racing","Sports","Fighting","Puzzle","Open World","Co-op"];
  let activeCategory = "";
  function getCategory(game){
    const n=(game.name||"").toLowerCase();
    if(/resident evil|silent hill|outlast|until dawn|alan wake|dead space|the evil within|amnesia|visage/.test(n)) return "Horror";
    if(/persona|final fantasy|witcher|baldur|diablo|dragon.s dogma|metaphor|granblue|like a dragon|nier/.test(n)) return "RPG";
    if(/call of duty|battlefield|doom|far cry|hell.?divers|remnant|warhammer|suicide squad/.test(n)) return "Shooter";
    if(/tekken|street fighter|mortal kombat/.test(n)) return "Fighting";
    if(/crash bandicoot|spyro|cuphead|hollow knight|celeste|astro bot|prince of persia/.test(n)) return "Puzzle";
    if(/gran turismo|f1 25|the crew motorfest/.test(n)) return "Racing";
    if(/fc 26|nba 2k/.test(n)) return "Sports";
    if(/grand theft auto|red dead redemption|cyberpunk|watch dogs|mafia|horizon|assassin.s creed|avatar: frontiers/.test(n)) return "Open World";
    if(/elden ring|dark souls|bloodborne|sekiro|demon.s souls|lies of p|lords of the fallen|wo long|black myth|stellar blade|god of war|spider-man|ghost of tsushima|ghost of yōtei|devil may cry|ratchet|infamous|middle-earth|monster hunter|returnal|armored core/.test(n)) return "Action";
    return ["Action","Adventure","Horror","RPG","Shooter","Racing","Sports","Fighting","Puzzle","Open World","Co-op"].includes(game.genre) ? game.genre : "Adventure";
  }
  const categoryButtons = $("categoryButtons");
  categoryButtons.innerHTML = `<button class="category-btn active" type="button" data-category="">ALL GAMES</button>${CATEGORIES.map(c=>`<button class="category-btn" type="button" data-category="${c}">${c.toUpperCase()}</button>`).join("")}`;
  categoryButtons.addEventListener("click",e=>{const b=e.target.closest(".category-btn");if(!b)return;activeCategory=b.dataset.category;render();});
  function render(){
    $("gameCount").textContent=games.length;
    $("adminCount").textContent=`${games.length} لعبة`;
    const q=$("searchInput").value.trim().toLowerCase(), p=$("platformFilter").value;
    const filtered=games.filter(x=>(x.name||"").toLowerCase().includes(q)&&(!p||x.platform===p)&&(!activeCategory||(activeCategory==="Co-op"?x.coop===true:getCategory(x)===activeCategory)));
    document.querySelectorAll(".category-btn").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
    $("gamesGrid").innerHTML=filtered.map(x=>`<article class="game-card game-card-clickable" data-details="${esc(x.id)}" tabindex="0" role="button" aria-label="عرض تفاصيل ${esc(x.name)}"><div class="game-cover">${x.image?`<img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false">`:""}<span class="cover-placeholder" ${x.image?'hidden':''}>XH007</span><span class="platform-tag">${esc(x.platform)}</span></div><div class="game-info"><h3>${esc(x.name)}</h3><div class="game-meta"><span>${esc(getCategory(x))}</span>${x.coop?`<span class="coop-tag">${x.onlineCoop?(x.description&&x.description.startsWith("Local")?"LOCAL + ONLINE CO-OP":"ONLINE CO-OP"):"LOCAL CO-OP"}</span>`:""}<span>✦</span><span>اضغط للتفاصيل</span></div></div></article>`).join("");
    $("emptyState").hidden=filtered.length!==0;
    $("gamesGrid").style.display=filtered.length?"grid":"none";
    $("adminList").innerHTML=games.length?games.map(x=>`<div class="admin-row"><img class="admin-thumb" src="${esc(x.image||"")}" onerror="this.style.visibility='hidden'" alt=""><div class="admin-row-info"><b>${esc(x.name)}</b><small>${esc(x.platform)} · ${esc(getCategory(x))}</small></div><button class="mini-btn" data-edit="${x.id}">تعديل</button><button class="mini-btn delete" data-delete="${x.id}">حذف</button></div>`).join(""):`<p class="muted">لا توجد ألعاب مضافة حتى الآن.</p>`;
  }
  function openAdmin(){dialog.showModal();}
  function resetForm(){ $("gameForm").reset();$("editId").value="";$("saveGame").textContent="حفظ اللعبة";$("cancelEdit").hidden=true; }
  function startEdit(id){const x=games.find(g=>g.id===id);if(!x)return;$("editId").value=x.id;$("gameName").value=x.name;$("gamePlatform").value=x.platform;$("gameGenre").value=getCategory(x);$("gameImage").value=x.image||"";$("gameLink").value=x.link||"";$("gameDescription").value=x.description||"";$("saveGame").textContent="حفظ التعديلات";$("cancelEdit").hidden=false;$("gameName").focus();$("managePanel").scrollIntoView({behavior:"smooth"});}
  const detailsDialog=$("detailsDialog");
  let activeDetailsId=null;
  function showDetails(id){const x=games.find(g=>String(g.id)===String(id));if(!x)return;activeDetailsId=x.id;$("detailsTitle").textContent=x.name;const cover=$("detailsCover");cover.src=x.image||"";cover.hidden=!x.image;$("detailsPlatform").textContent=x.platform;$("detailsGenre").textContent=getCategory(x);$("detailsDescription").textContent=x.description||"لا يوجد وصف مضاف لهذه اللعبة.";const link=$("detailsLink");link.hidden=false;link.href=`game.html?id=${encodeURIComponent(x.id)}`;link.textContent="فتح صفحة اللعبة ↗";$("detailsNoLink").hidden=true;detailsDialog.showModal();}
  $("gamesGrid").addEventListener("click",e=>{const card=e.target.closest("[data-details]");if(card)showDetails(card.dataset.details);});
  $("gamesGrid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-details]")){e.preventDefault();showDetails(e.target.dataset.details);}});
  $("closeDetails").addEventListener("click",()=>detailsDialog.close());
  $("openAdmin").addEventListener("click",openAdmin);$("heroAdmin").addEventListener("click",openAdmin);$("addGameTop").addEventListener("click",()=>{openAdmin();resetForm();});$("emptyAdd").addEventListener("click",()=>{openAdmin();resetForm();});
  $("gameForm").addEventListener("submit",e=>{e.preventDefault();const id=$("editId").value;const item={id:id||String(Date.now()),coop:!!games.find(x=>x.id===id)?.coop,name:$("gameName").value.trim(),platform:$("gamePlatform").value,genre:$("gameGenre").value,image:$("gameImage").value.trim(),link:$("gameLink").value.trim(),description:$("gameDescription").value.trim()};if(!item.name)return;if(id){games=games.map(x=>x.id===id?item:x);toast("تم تحديث اللعبة");}else{games.unshift(item);toast("تمت إضافة اللعبة");}save();resetForm();});
  $("cancelEdit").addEventListener("click",resetForm);
  $("adminList").addEventListener("click",e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit)startEdit(edit);if(del&&confirm("متأكد من حذف اللعبة؟")){games=games.filter(x=>x.id!==del);save();toast("تم حذف اللعبة");}});
  ["searchInput","platformFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",render));
  document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));$("managePanel").hidden=b.dataset.tab!=="manage";$("backupPanel").hidden=b.dataset.tab!=="backup";}));
  $("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(games,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="XHUNTER007-games-backup.json";a.click();URL.revokeObjectURL(a.href);toast("تم تجهيز النسخة الاحتياطية");});
  $("importFile").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!Array.isArray(data)||!data.every(x=>x&&x.name))throw Error();if(confirm(`استيراد ${data.length} لعبة؟ سيتم استبدال المكتبة الحالية.`)){games=data.map(x=>({id:String(x.id||Date.now()+Math.random()),name:String(x.name),platform:["PS4","PS5"].includes(x.platform)?x.platform:"PS4",genre:x.genre||"Other",image:x.image||"",link:x.link||"",description:x.description||""}));save();toast("تم استيراد المكتبة");}}catch{toast("ملف غير صالح");}e.target.value="";});
  $("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");document.querySelectorAll(".nav-link").forEach(n=>n.classList.toggle("active",n===a));}));
  render();
})();