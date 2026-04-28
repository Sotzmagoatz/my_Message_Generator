//generates a random whole number to be used to find the combinations for the randomScenerios

function generateRandomNumber(num) {
    return Math.floor(Math.random() * num)
  }
// variable to hold all the arrays to be used to create the randomScenerios

  const funnyWords = {
    person: ['Jack', 'Bob', 'Susan', 'Annet', 'Hank', 'Cait'],
    funnyHat: ['Sailor hat', 'Scubba mask', 'Hard hat', 'Sombrero', 'Jester hat'],
    activity: ['juggling oranges on a highwire', 'picking buggies from nose', 'playing a harp that only produces fart noises', 'squawking rubber chickens over a shark tank', 'balancing on a ball while performing ventriloquist act']
  }
  
  // Store funny words in an new array
  let randomScenerio = []
  
  // Iterate over the properties in the funnyWords array
  for(let property in funnyWords) {
    let optionIdx = generateRandomNumber(funnyWords[property].length)
  
    // takes the properties from funnyWords and adds a string to them to create a funny phrase. 
    switch(property) {
      case 'person':
        randomScenerio.push(`We have "${funnyWords[property][optionIdx]}".`)
        break
      case 'funnyHat':
        randomScenerio.push(`Wearing a: "${funnyWords[property][optionIdx]}".`)
        break
      case 'activity':
        randomScenerio.push(`Was found: "${funnyWords[property][optionIdx]}".`)
        break
      default:
        randomScenerio.push('There is not enough info.')
    }
  }
  
   // new function that logs variable punchLine and takes the randomScenario joining each part together in a new line'\n'

  function setUp(funny) {
    const punchLine = randomScenerio.join('\n')
    console.log(punchLine)
  }
  
  setUp(randomScenerio);
  