const mySiteData = {
    siteTitle: ">>elcnusutats website",
    statusUpdate: "currently living life, yeah can't believe it",

    
    sparkleTrail: {
        color: "#ff00ff",
        offsetX: 10, 
        offsetY: 15  
    },

    
    pet: {
        name: "cool cat",
        image: "cat image.jpg", 
        greetings: [
            "meow",
            "this website is cool!",
            "did you know this website was made in 67 days?",
            "i am a cat im pretty sure",
            "pet me genemons."
        ]
    },
    
    
    music: {
        title: "now playing: cool music",
        tracks: ["websitemusic.mp3", "websitemusic2.mp3"] 
    },

    
    terminalTitle: "my coding languages",
    terminalText: "> loading...\n> LUA \n> HTML/CSS   \n> JAVASCRIPT \n> C#",

    
    navigation: [
        { name: ">>about me", pageId: "about" },
        { name: ">>links", pageId: "links" },
        { name: ">>tools", pageId: "resources" }
    ],

    
    pages: {
        "about": {
            title: ">>about me",
            content: `
                <h3 class="hot-pink center-text">about me</h3>
                <p>hey, im elcnusutats previously known as <>. i like making random stuff </p>
                <p>im good at breaking code, and sum other stuff</p>
            `
        },
        "links": {
            title: ">>my links",
            content: `
                <p>take a look :)</p>
                <ul>
                    <li><a href="https://github.com/elcnusutats" target="_blank">[ github ]</a></li>
                    <p>more stuff added soon :D</p>
                </ul>
            `
        },
        "resources": {
            title: ">>tools",
            content: `
                <p>things that made this website possible...</p>
                <div class="resource-item">
                    <div class="resource-title">visual studio code</div>
                    <div class="resource-desc">this is what i used to make this</div>
                </div>
                <div class="resource-item">
                    <div class="resource-title">visits tracker</div>
                    <div class="resource-desc">used to track my visits</div>
                </div>
                <div class="resource-item">
                    <div class="resource-title">blinkies.cafe</div>
                    <div class="resource-desc">used this tool for like the background and other stuff :D</div>
                </div>
            `
        }
    },

    
    badges: [
        { image: "blinkiesCafe-To.gif", link: "#" },
        { image: "blinkiesCafe-6D.gif", link: "#" },
        { image: "https://cyber.dabamos.de/88x31/lua.gif", link: "#" },
        { image: "https://cyber.dabamos.de/88x31/html40.gif", link: "#" },
        { image: "https://cyber.dabamos.de/88x31/css.gif", link: "#" },
        { image: "https://cyber.dabamos.de/88x31/js.gif", link: "#" }
    ]
};