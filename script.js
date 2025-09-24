
    var h = document.getElementById('form')
    for(let i = 0; i < 15; i ++)
        {
            const tr = document.createElement('tr')
            for(let ii = 0; ii < 10; ii ++)
                {
                    const newElement = document.createElement('td')
                    newElement.id = "x" + ii +"y" +i
                    newElement.className = "griditem"
                    tr.appendChild(newElement)
                    h.append(tr)
}
        }
        //mew
        const newElement = document.createElement('td')
                    newElement.id = "x" + 151 +"y" + 151
                    newElement.className = "griditem"
                    //tr.appendChild(newElement)
                    h.append(newElement)


const pokemons = [
  //x0
  {
    name: "bulbasaur",
    y: 0,
    x: 0 
    ,nr: 1
  },
{ 
    name: "ivysaur",
    y: 1,
    x: 0 
    ,nr: 2
  } ,
{ 
    name: "venusaur",
    y: 2,
    x: 0 
    ,nr: 3
  },
{ 
 name: "charmander",
  y: 3,
  x: 0
  ,nr: 4  
},
{ 
    name: "charmeleon",
    y: 4,
    x: 0 
    ,nr: 5
  },
  { 
    name: "charizard",
      y: 5,
      x: 0 
      ,nr: 6
    },
    { 
        name: "squirtle",
        y: 6,
        x: 0 
        ,nr: 7
      } ,
    { 
        name: "wartortle",
        y: 7,
        x: 0 
        ,nr: 8
      },
       { 
        name: "blastoise",
        y: 8,
        x: 0 
        ,nr: 8
      },
    { 
        name: "caterpie",
        y: 9,
        x: 0 
        ,nr: 10
      },
      { 
          name: "metapod",
          y: 10,
          x: 0 
          ,nr: 11
        },
        { 
            name: "butterfree",
            y: 11,
            x: 0 
            ,nr: 12
          },
          { 
              name: "weedle",
              y: 12,
              x: 0 
              ,nr: 13
            },
            { 
                name: "kakuna",
                y: 13,
                x: 0 
                ,nr: 14
              },
              { 
                  name: "beedrill",
                  y: 14,
                  x: 0 
                  ,nr: 15
                },
//x1
  { 
    name: "pidgey",
    y: 0,
    x: 1 
    ,nr: 16
  },
  { 
      name: "pidgeotto",
      y: 1,
      x: 1 
      ,nr: 17
    },
    { 
        name: "pidgeot",
        y: 2,
        x: 1 
        ,nr: 18
      },
      { 
          name: "rattata",
          y: 3,
          x: 1 
          ,nr: 19
        },
        { 
            name: "raticate",
            y: 4,
            x: 1 
            ,nr: 20
          },
          { 
            name: "spearow",
            y: 5,
            x: 1 
            ,nr: 21
          },
          { 
              name: "fearow",
              y: 6,
              x: 1 
              ,nr: 22
            },
            { 
                name: "ekans",
                y: 7,
                x: 1
                ,nr: 23
              },
              { 
                  name: "arbok",
                  y: 8,
                  x: 1 
                  ,nr: 24
                },
                { 
                    name: "pikachu",
                    y: 9,
                    x: 1
                    ,nr: 25
                  },
                  { 
                      name: "raichu",
                      y: 10,
                      x: 1 
                      ,nr: 26
                    },
                    { 
                        name: "sandshrew",
                        y: 11,
                        x: 1
                        ,nr: 27
                      },
                      { 
                          name: "sandslash",
                          y: 12,
                          x: 1 
                          ,nr: 28
                        },
                        { 
                            name: "nidoranf",
                            y: 13,
                            x: 1
                            ,nr: 29
                          },
                          { 
                              name: "nidorina",
                              y: 14,
                              x: 1 
                              ,nr: 30
                            },
//x2

  { 
    name: "nidoqueen",
    y: 0,
    x: 2 
    ,nr: 31
  },
  { 
    name: "nidoranm",
    y: 1,
    x: 2
    ,nr: 32
  },
  { 
      name: "nidorino",
      y: 2,
      x: 2 
      ,nr: 33
    },
    { 
        name: "nidoking",
        y: 3,
        x: 2 
        ,nr: 34
      },
      { 
        name: "clefairy",
        y: 4,
        x: 2 
        ,nr: 35
      },
      { 
        name: "clefable",
        y: 5,
        x: 2 
        ,nr: 36
      },
      { 
        name: "vulpix",
        y: 6,
        x: 2 
        ,nr: 37
      },
      { 
        name: "ninetales",
        y: 7,
        x: 2 
        ,nr: 38
      },
      { 
        name: "jigglypuff",
        y: 8,
        x: 2 
        ,nr: 39
      },
      { 
        name: "wigglytuff",
        y: 9,
        x: 2 
        ,nr: 40
      },
      { 
        name: "zubat",
        y: 10,
        x: 2 
        ,nr: 41
      },
      { 
        name: "golbat",
        y: 11,
        x: 2 
        ,nr: 42
      },
      { 
        name: "oddish",
        y: 12,
        x: 2 
        ,nr: 43
      },
      { 
        name: "gloom",
        y: 13,
        x: 2 
        ,nr: 44
      },
      { 
        name: "vileplume",
        y: 14,
        x: 2 
        ,nr: 45
      },
      //x3
      { 
        name: "paras",
        y: 0,
        x: 3
        ,nr: 46
      },
      { 
        name: "parasect",
        y: 1,
        x: 3 
        ,nr: 47
      },
      { 
        name: "venonat",
        y: 2,
        x: 3
        ,nr: 48
      },
      { 
        name: "venomoth",
        y: 3,
        x: 3 
        ,nr: 49
      },
      { 
        name: "diglett",
        y: 4,
        x: 3
        ,nr: 50
      },
      { 
        name: "dugtrio",
        y: 5,
        x: 3 
        ,nr: 51
      },
      { 
        name: "meowth",
        y: 6,
        x: 3 
        ,nr: 52
      },
      { 
        name: "persian",
        y: 7,
        x: 3 
        ,nr: 53
      },
      { 
        name: "psyduck",
        y: 8,
        x: 3 
        ,nr: 54
      },
      { 
        name: "golduck",
        y: 9,
        x: 3 
        ,nr: 55
      },
      { 
        name: "mankey",
        y: 10,
        x: 3 
        ,nr: 56
      },
      { 
        name: "primeape",
        y: 11,
        x: 3 
        ,nr: 57
      },
      { 
        name: "growlithe",
        y: 12,
        x: 3 
        ,nr: 58
      },
      { 
        name: "arcanine",
        y: 13,
        x: 3 
        ,nr: 59
      },
      { 
        name: "poliwag",
        y: 14,
        x: 3 
        ,nr: 60
      },
      //x4
      { 
        name: "poliwhirl",
        y: 0,
        x: 4 
        ,nr: 61
      },
      { 
        name: "poliwrath",
        y: 1,
        x: 4 
        ,nr: 62
      },
      { 
        name: "abra",
        y: 2,
        x: 4 
        ,nr: 63
      },
      { 
        name: "kadabra",
        y: 3,
        x: 4 
        ,nr: 64
      },
      { 
        name: "alakazam",
        y: 4,
        x: 4 
        ,nr: 65
      },
      { 
        name: "machop",
        y: 5,
        x: 4 
        ,nr: 66
      },
      { 
        name: "machoke",
        y: 6,
        x: 4 
        ,nr: 67
      },
      { 
        name: "machamp",
        y: 7,
        x: 4 
        ,nr: 68
      },
      { 
        name: "bellsprout",
        y: 8,
        x: 4 
        ,nr: 69
      },
      { 
        name: "weepinbell",
        y: 9,
        x: 4 
        ,nr: 70
      },
      { 
        name: "victreebel",
        y: 10,
        x: 4 
        ,nr: 71
      },
      { 
        name: "tentacool",
        y: 11,
        x: 4 
        ,nr: 72
      },
      { 
        name: "tentacruel",
        y: 12,
        x: 4 
        ,nr: 73
      },
      { 
        name: "geodude",
        y: 13,
        x: 4 
        ,nr: 74
      },
      { 
        name: "graveler",
        y: 14,
        x: 4 
        ,nr: 75
      },
      //x5
      { 
        name: "golem",
        y: 0,
        x: 5 
        ,nr: 76
      },
      { 
        name: "ponyta",
        y: 1,
        x: 5 
        ,nr: 77
      },
      { 
        name: "rapidash",
        y: 2,
        x: 5 
        ,nr: 78
      },
      { 
        name: "slowpoke",
        y: 3,
        x: 5 
        ,nr: 79
      },
      { 
        name: "slowbro",
        y: 4,
        x: 5 
        ,nr: 80
      },
      { 
        name: "magnemite",
        y: 5,
        x: 5 
        ,nr: 81
      },
      { 
        name: "magneton",
        y: 6,
        x: 5 
        ,nr: 82
      },
      { 
        name: "farfetch'd",
        y: 7,
        x: 5 
        ,nr: 83
      },
      { 
        name: "doduo",
        y: 8,
        x: 5 
        ,nr: 84
      },
      { 
        name: "dodrio",
        y: 9,
        x: 5 
        ,nr: 85
      },
      { 
        name: "seel",
        y: 10,
        x: 5 
        ,nr: 86
      },
      { 
        name: "dewgong",
        y: 11,
        x: 5 
        ,nr: 87
      },
      { 
        name: "grimer",
        y: 12,
        x: 5 
        ,nr: 88
      },
      { 
        name: "muk",
        y: 13,
        x: 5 
        ,nr: 89
      },
      { 
        name: "shellder",
        y: 14,
        x: 5 
        ,nr: 90
      },
      //x6
      { 
        name: "cloyster",
        y: 0,
        x: 6 
        ,nr: 91
      },
      { 
        name: "gastly",
        y: 1,
        x: 6 
        ,nr: 92
      },
      { 
        name: "haunter",
        y: 2,
        x: 6 
        ,nr: 93
      },
      { 
        name: "gengar",
        y: 3,
        x: 6 
        ,nr: 94
      },
      { 
        name: "onix",
        y: 4,
        x: 6 
        ,nr: 95
      },
      { 
        name: "drowzee",
        y: 5,
        x: 6 
        ,nr: 96
      },
      { 
        name: "hypno",
        y: 6,
        x: 6 
        ,nr: 97
      },
      { 
        name: "krabby",
        y: 7,
        x: 6 
        ,nr: 98
      },
      { 
        name: "kingler",
        y: 8,
        x: 6 
        ,nr: 99
      },
      { 
        name: "voltorb",
        y: 9,
        x: 6 
        ,nr: 100
      },
      { 
        name: "electrode",
        y: 10,
        x: 6 
        ,nr: 101
      },
      { 
        name: "exeggcute",
        y: 11,
        x: 6 
        ,nr: 102
      },
      { 
        name: "exeggutor",
        y: 12,
        x: 6 
        ,nr: 103
      },
      { 
        name: "cubone",
        y: 13,
        x: 6 
        ,nr: 104
      },
      { 
        name: "marowak",
        y: 14,
        x: 6 
        ,nr: 105
      },
      //x7
      { 
        name: "hitmonlee",
        y: 0,
        x: 7 
        ,nr: 106
      },
      { 
        name: "hitmonchan",
        y: 1,
        x: 7 
        ,nr: 107
      },
      { 
        name: "lickitung",
        y: 2,
        x: 7 
        ,nr: 108
      },
      { 
        name: "koffing",
        y: 3,
        x: 7 
        ,nr: 109
      },
      { 
        name: "weezing",
        y: 4,
        x: 7 
        ,nr: 110
      },
      { 
        name: "rhyhorn",
        y: 5,
        x: 7 
        ,nr: 111
      },
      { 
        name: "rhydon",
        y: 6,
        x: 7 
        ,nr: 112
      },
      { 
        name: "chansey",
        y: 7,
        x: 7 
        ,nr: 113
      },
      { 
        name: "tangela",
        y: 8,
        x: 7 
        ,nr: 114
      },
      { 
        name: "kangaskhan",
        y: 9,
        x: 7 
        ,nr: 115
      },
      { 
        name: "horsea",
        y: 10,
        x: 7 
        ,nr: 116
      },
      { 
        name: "seadra",
        y: 11,
        x: 7 
        ,nr: 117
      },
      { 
        name: "goldeen",
        y: 12,
        x: 7 
        ,nr: 118
      },
      { 
        name: "seaking",
        y: 13,
        x: 7 
        ,nr: 119
      },
      { 
        name: "staryu",
        y: 14,
        x: 7 
        ,nr: 120
      },
      //x8
      { 
        name: "starmie",
        y: 0,
        x: 8 
        ,nr: 121
      },
      { 
        name: "mr.mime",
        y: 1,
        x: 8 
        ,nr: 122
      },
      
      { 
        name: "scyther",
        y: 2,
        x: 8 
        ,nr: 123
      },
      
      { 
        name: "jynx",
        y: 3,
        x: 8 
        ,nr: 124
      },
      
      { 
        name: "electabuzz",
        y: 4,
        x: 8 
        ,nr: 125
      },
      
      { 
        name: "magmar",
        y: 5,
        x: 8 
        ,nr: 126
      },
      
      { 
        name: "pinsir",
        y: 6,
        x: 8 
        ,nr: 127
      },
      
      { 
        name: "tauros",
        y: 7,
        x: 8 
        ,nr: 128
      },
      
      { 
        name: "magikarp",
        y: 8,
        x: 8 
        ,nr: 129
      },
      
      { 
        name: "gyarados",
        y: 9,
        x: 8 
        ,nr: 130
      },
      
      { 
        name: "lapras",
        y: 10,
        x: 8 
        ,nr: 131
      },
      
      { 
        name: "ditto",
        y: 11,
        x: 8 
        ,nr: 132
      },
      
      { 
        name: "eevee",
        y: 12,
        x: 8 
        ,nr: 133
      },
      
      { 
        name: "vaporeon",
        y: 13,
        x: 8 
        ,nr: 134
      },
      
      { 
        name: "jolteon",
        y: 14,
        x: 8 
        ,nr: 135
      },
//x9
      { 
        name: "flareon",
        y: 0,
        x: 9 
        ,nr: 136
      },
      { 
        name: "porygon",
        y: 1,
        x: 9 
        ,nr: 137
      },
      { 
        name: "omanyte",
        y: 2,
        x: 9 
        ,nr: 138
      },
      { 
        name: "omastar",
        y: 3,
        x: 9 
        ,nr: 139
      },
      { 
        name: "kabuto",
        y: 4,
        x: 9 
        ,nr: 140
      },
      { 
        name: "kabutops",
        y: 5,
        x: 9 
        ,nr: 141
      },
      {
        name: "aerodactyl",
        y: 6,
        x: 9 
        ,nr: 142
      },
      {
        name: "snorlax",
        y: 7,
        x: 9 
        ,nr: 143
      },
      {
        name: "articuno",
        y: 8,
        x: 9 
        ,nr: 144
      },
      {
        name: "zapdos",
        y: 9,
        x: 9 
        ,nr: 145
      },
      {
        name: "moltres",
        y: 10,
        x: 9 
        ,nr: 146
      },
      {
        name: "dratini",
        y: 11,
        x: 9 
        ,nr: 147
      },
      {
        name: "dragonair",
        y: 12,
        x: 9 
        ,nr: 148
      },
      {
        name: "dragonite",
        y: 13,
        x: 9 
        ,nr: 149
      },
      {
        name: "mewtwo",
        y: 14,
        x: 9 
        ,nr: 150
      },
      {
        name: "mew",
        y: 151,
        x: 151 
        ,nr: 151
      },
]

var inputfield = document.getElementById('inputfield')

function onEnterPress() {
    for(let i = 0; i < pokemons.length; i ++)
        {
            console.log(pokemons[i].name)
            if(pokemons[i].name == inputfield.value)
            {
                let element = document.getElementById('x' + pokemons[i].x + 'y' + pokemons[i].y)
                console.log("i" + element)
                element.innerHTML= pokemons[i].nr +". " + pokemons[i].name
                
                inputfield.value = ""
            }
        }

}
inputfield.addEventListener('keydown', function(event) {
    // Check if the pressed key is "Enter"
    if (event.key === 'Enter') {
        onEnterPress();  // Trigger the function
    }
});